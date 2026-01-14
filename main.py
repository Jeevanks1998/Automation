from fastapi import FastAPI
from oauth import get_flow
from google_services import fetch_all_users
from recert import store_users, get_users, update_status, summary
from scheduler import start_scheduler

app = FastAPI(title="GA-GTM Recert Automation")

start_scheduler()

@app.get("/auth/login")
def login():
    flow = get_flow()
    url, _ = flow.authorization_url(prompt="consent")
    return {"url": url}

@app.get("/auth/callback")
def callback(code: str):
    flow = get_flow()
    flow.fetch_token(code=code)
    creds = flow.credentials

    users = fetch_all_users(creds)
    store_users(users)

    return {"message": "Users synced successfully", "count": len(users)}

@app.get("/users")
def users():
    return get_users()

@app.put("/users/{user_id}")
def approve(user_id: str, payload: dict):
    update_status(user_id, payload)
    return {"status": "updated"}

@app.get("/reports/summary")
def report():
    return summary()