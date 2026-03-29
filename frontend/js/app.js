const API_BASE = "http://127.0.0.1:8000";

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const submitBtn = document.getElementById("submit-btn");
const restartBtn = document.getElementById("restart-btn");

const questionsContainer = document.getElementById("questions-container");
const correctCountEl = document.getElementById("correct-count");
const scoreEl = document.getElementById("score");
const resultDetails = document.getElementById("result-details");

let questions = [];
let answers = {};

startBtn.addEventListener("click", startQuiz);
submitBtn.addEventListener("click", submitQuiz);
restartBtn.addEventListener("click", restartQuiz);

async function startQuiz() {
  try {
    const response = await fetch(`${API_BASE}/questions`);
    const data = await response.json();

    questions = data;
    answers = {};

    renderQuestions();

    startScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
  } catch (error) {
    alert("Không tải được câu hỏi.");
    console.error(error);
  }
}

function renderQuestions() {
  questionsContainer.innerHTML = "";

  questions.forEach((q, index) => {
    const card = document.createElement("div");
    card.className = "question-card";

    const title = document.createElement("p");
    title.innerHTML = `<strong>Câu ${index + 1}:</strong> ${q.question}`;
    card.appendChild(title);

    q.options.forEach((option) => {
      const optionDiv = document.createElement("div");
      optionDiv.className = "option";
      optionDiv.textContent = option;

      optionDiv.addEventListener("click", () => {
        answers[q.id] = option;
        renderQuestions();
      });

      if (answers[q.id] === option) {
        optionDiv.classList.add("selected");
      }

      card.appendChild(optionDiv);
    });

    questionsContainer.appendChild(card);
  });
}

async function submitQuiz() {
  const payload = {
    answers: Object.keys(answers).map((qid) => ({
      question_id: Number(qid),
      selected_answer: answers[qid]
    }))
  };

  try {
    const response = await fetch(`${API_BASE}/submit`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    renderResult(data);

    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");
  } catch (error) {
    alert("Nộp bài thất bại.");
    console.error(error);
  }
}

function renderResult(data) {
  correctCountEl.textContent = `${data.correct_count}/${data.total_questions}`;
  scoreEl.textContent = data.score;

  resultDetails.innerHTML = "";

  data.results.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "question-card";

    card.innerHTML = `
      <p><strong>Câu ${index + 1}:</strong> ${item.question}</p>
      <p>Đáp án bạn chọn: ${item.selected_answer || "Chưa chọn"}</p>
      <p>Đáp án đúng: ${item.correct_answer}</p>
      <p class="${item.is_correct ? "correct" : "wrong"}">
        ${item.is_correct ? "Đúng" : "Sai"}
      </p>
    `;

    resultDetails.appendChild(card);
  });
}

function restartQuiz() {
  questions = [];
  answers = {};

  questionsContainer.innerHTML = "";
  resultDetails.innerHTML = "";

  resultScreen.classList.add("hidden");
  quizScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
}