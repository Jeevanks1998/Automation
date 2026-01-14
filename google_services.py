from googleapiclient.discovery import build

def fetch_all_users(credentials):
    users = []

    ga = build("analyticsadmin", "v1beta", credentials=credentials)
    gtm = build("tagmanager", "v2", credentials=credentials)

    # GA USERS
    accounts = ga.accounts().list().execute().get("accounts", [])
    for acc in accounts:
        props = ga.properties().list(
            filter=f"parent:{acc['name']}"
        ).execute().get("properties", [])

        for prop in props:
            links = ga.properties().userLinks().list(
                parent=prop["name"]
            ).execute().get("userLinks", [])

            for u in links:
                users.append({
                    "platform": "GA",
                    "resource": prop["displayName"],
                    "email": u["emailAddress"],
                    "role": ",".join(u["directRoles"]),
                    "status": "PENDING"
                })

    # GTM USERS
    accounts = gtm.accounts().list().execute().get("account", [])
    for acc in accounts:
        containers = gtm.accounts().containers().list(
            parent=acc["path"]
        ).execute().get("container", [])

        for c in containers:
            perms = gtm.accounts().containers().users().list(
                parent=c["path"]
            ).execute().get("user", [])

            for u in perms:
                users.append({
                    "platform": "GTM",
                    "resource": c["name"],
                    "email": u["emailAddress"],
                    "role": u["permissionLevel"],
                    "status": "PENDING"
                })

    return users
