import sqlite3
from datetime import datetime

DB_PATH = "sentiment.db"

def init_db():
    conn = sqlite3.connect(DB_PATH)
    conn.execute("""
        CREATE TABLE IF NOT EXISTS analyses (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            text TEXT NOT NULL,
            label TEXT NOT NULL,
            polarity REAL NOT NULL,
            subjectivity REAL NOT NULL,
            summary TEXT,
            created_at TEXT NOT NULL
        )
    """)
    conn.commit()
    conn.close()

def save_analysis(text: str, result: dict):
    conn = sqlite3.connect(DB_PATH)
    conn.execute(
        "INSERT INTO analyses (text, label, polarity, subjectivity, summary, created_at) VALUES (?,?,?,?,?,?)",
        (text, result["label"], result["polarity"], result["subjectivity"],
         result.get("summary", ""), datetime.now().isoformat())
    )
    conn.commit()
    conn.close()

def get_history(limit: int = 50):
    conn = sqlite3.connect(DB_PATH)
    rows = conn.execute(
        "SELECT id, text, label, polarity, subjectivity, summary, created_at FROM analyses ORDER BY id DESC LIMIT ?",
        (limit,)
    ).fetchall()
    conn.close()
    return [
        {"id": r[0], "text": r[1], "label": r[2], "polarity": r[3],
         "subjectivity": r[4], "summary": r[5], "created_at": r[6]}
        for r in rows
    ]
