from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from analyzer import analyze_text, analyze_bulk
from database import init_db, save_analysis, get_history
import pandas as pd
import io

app = FastAPI(title="Sentiment Analysis API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

init_db()

class TextInput(BaseModel):
    text: str

@app.get("/")
def root():
    return {"message": "Sentiment Analysis API is running!"}

@app.post("/analyze")
def analyze(input: TextInput):
    result = analyze_text(input.text)
    save_analysis(input.text, result)
    return result

@app.post("/bulk")
async def bulk_analyze(file: UploadFile = File(...)):
    content = await file.read()
    df = pd.read_csv(io.StringIO(content.decode("utf-8")))
    text_col = next((c for c in df.columns if "text" in c.lower()), df.columns[0])
    texts = df[text_col].dropna().tolist()
    results = analyze_bulk(texts)
    for text, res in zip(texts, results):
        save_analysis(text, res)
    return {"count": len(results), "results": results}

@app.get("/history")
def history(limit: int = 50):
    return get_history(limit)

@app.get("/stats")
def stats():
    data = get_history(1000)
    total = len(data)
    pos = sum(1 for d in data if d["label"] == "Positive")
    neg = sum(1 for d in data if d["label"] == "Negative")
    neu = sum(1 for d in data if d["label"] == "Neutral")
    return {"total": total, "positive": pos, "negative": neg, "neutral": neu}
