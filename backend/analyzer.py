from textblob import TextBlob

def analyze_text(text: str) -> dict:
    blob = TextBlob(text)
    polarity = round(blob.sentiment.polarity, 2)
    subjectivity = round(blob.sentiment.subjectivity, 2)

    if polarity > 0.1:
        label = "Positive"
    elif polarity < -0.1:
        label = "Negative"
    else:
        label = "Neutral"

    summaries = {
        "Positive": "This text expresses a positive sentiment.",
        "Negative": "This text conveys negative emotions or dissatisfaction.",
        "Neutral": "This text appears mostly objective or neutral in tone.",
    }

    return {
        "text": text,
        "label": label,
        "polarity": polarity,
        "subjectivity": subjectivity,
        "summary": summaries[label],
    }

def analyze_bulk(texts: list) -> list:
    return [analyze_text(t) for t in texts]
