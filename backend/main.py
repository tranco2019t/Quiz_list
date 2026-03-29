from typing import List

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from questions_data import questions

app = FastAPI()

# Cho phép frontend gọi API từ file HTML riêng
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class AnswerItem(BaseModel):
    question_id: int
    selected_answer: str


class SubmitRequest(BaseModel):
    answers: List[AnswerItem]


@app.get("/questions")
def get_questions():
    public_questions = []

    for q in questions:
        public_questions.append({
            "id": q["id"],
            "question": q["question"],
            "options": q["options"]
        })

    return public_questions


@app.post("/submit")
def submit_quiz(data: SubmitRequest):
    correct_count = 0
    results = []

    user_answers = {
        item.question_id: item.selected_answer
        for item in data.answers
    }

    for q in questions:
        selected = user_answers.get(q["id"], None)
        is_correct = selected == q["correct_answer"]

        if is_correct:
            correct_count += 1

        results.append({
            "question_id": q["id"],
            "question": q["question"],
            "selected_answer": selected,
            "correct_answer": q["correct_answer"],
            "is_correct": is_correct
        })

    total_questions = len(questions)
    score = round((correct_count / total_questions) * 10, 2)

    return {
        "total_questions": total_questions,
        "correct_count": correct_count,
        "score": score,
        "results": results
    }