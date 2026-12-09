import os
import psycopg
from dotenv import load_dotenv

load_dotenv()  # Reads DATABASE_URL from backend/.env

url = os.getenv("DATABASE_URL")

try:
    with psycopg.connect(url) as conn:
        with conn.cursor() as cur:
            cur.execute("SELECT version();")
            db_version = cur.fetchone()
            print("Connected successfully!")
            print("PostgreSQL version:", db_version[0])
except Exception as e:
    print("Connection failed:", e)