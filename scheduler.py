from apscheduler.schedulers.background import BackgroundScheduler
from db import supabase
from emailer import send_email

def daily_check():
    pending = supabase.table("user_access") \
        .select("*") \
        .eq("status", "PENDING") \
        .execute().data

    for u in pending:
        send_email(
            u["email"],
            "GA / GTM Access Recertification",
            "Please review and approve your access."
        )

def start_scheduler():
    scheduler = BackgroundScheduler()
    scheduler.add_job(daily_check, "cron", hour=9)
    scheduler.start()