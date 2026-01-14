from db import supabase
from utils import now

def store_users(users):
    for u in users:
        supabase.table("user_access").insert(u).execute()

def get_users():
    return supabase.table("user_access").select("*").execute().data

def update_status(user_id: str, payload: dict):
    supabase.table("user_access").update({
        "status": payload["status"],
        "updated_at": now()
    }).eq("id", user_id).execute()

def summary():
    data = get_users()
    total = len(data)
    approved = len([d for d in data if d["status"] == "APPROVED"])

    return {
        "total": total,
        "approved": approved,
        "pending": total - approved,
        "completion": round((approved / total) * 100, 2) if total else 0
    }
