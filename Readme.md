Dưới đây là file **README.md hoàn chỉnh** cho project Quiz App của bạn (chuẩn để nộp luôn) 👇

---

# 📘 Quiz App – FastAPI + Frontend (HTML/CSS/JS)

---

## 1. 📝 Mô tả ngắn gọn

Đây là ứng dụng **trắc nghiệm đơn giản** cho phép người dùng:

* Xem danh sách câu hỏi
* Chọn đáp án
* Nộp bài
* Xem kết quả gồm:

  * Số câu đúng
  * Điểm số
  * Chi tiết từng câu đúng/sai

Ứng dụng được xây dựng theo mô hình:

* **Backend:** FastAPI (Python)
* **Frontend:** HTML + CSS + JavaScript (không dùng Node.js)

---

## 2. 🧱 Cấu trúc source chính

```bash
quiz-app/
│
├── backend/
│   ├── main.py              # API FastAPI
│   ├── questions_data.py   # Dữ liệu câu hỏi
│   └── requirements.txt    # Thư viện Python
│
├── frontend/
│   ├── index.html          # Giao diện chính
│   ├── css/
│   │   └── style.css       # Style giao diện
│   └── js/
│       └── app.js          # Logic frontend
│
└── README.md
```

---

## 3. 🔍 Tra cứu nhanh (muốn sửa gì → vào file nào)

| Muốn sửa                       | File                        |
| ------------------------------ | --------------------------- |
| Nội dung câu hỏi               | `backend/questions_data.py` |
| Logic API (chấm điểm)          | `backend/main.py`           |
| URL API                        | `frontend/js/app.js`        |
| Giao diện (HTML)               | `frontend/index.html`       |
| Style (màu sắc, layout)        | `frontend/css/style.css`    |
| Logic frontend (click, submit) | `frontend/js/app.js`        |

---

## 4. 🚀 Cách chạy

### Bước 1: Tạo virtual environment

```bash
python -m venv .venv
```

### Bước 2: Activate venv

```bash
.venv\Scripts\activate
```

---

### Bước 3: Cài thư viện backend

```bash
cd backend
pip install -r requirements.txt
```

---

### Bước 4: Chạy backend

```bash
uvicorn main:app --reload
```

Backend chạy tại:

```
http://127.0.0.1:8000
```

---

### Bước 5: Chạy frontend

Cách 1 (khuyến nghị):

```bash
cd frontend
python -m http.server 5500
```

Mở trình duyệt:

```
http://127.0.0.1:5500
```

---

## 5. 📡 API Contract

### 🔹 GET /questions

Trả danh sách câu hỏi (không bao gồm đáp án đúng)

#### Response:

```json
[
  {
    "id": 1,
    "question": "React là gì?",
    "options": ["Ngôn ngữ", "Thư viện JS", "Database", "OS"]
  }
]
```

---

### 🔹 POST /submit

Gửi đáp án người dùng và nhận kết quả chấm điểm

#### Request:

```json
{
  "answers": [
    { "question_id": 1, "selected_answer": "JavaScript" },
    { "question_id": 2, "selected_answer": "HTML" }
  ]
}
```

---

#### Response:

```json
{
  "total_questions": 5,
  "correct_count": 4,
  "score": 8,
  "results": [
    {
      "question_id": 1,
      "question": "...",
      "selected_answer": "...",
      "correct_answer": "...",
      "is_correct": true
    }
  ]
}
```

---

## 6. ✅ Checklist trước khi nộp

* [ ] Backend chạy được (`uvicorn main:app --reload`)
* [ ] Truy cập được `/questions`
* [ ] Truy cập được `/docs`
* [ ] Frontend hiển thị câu hỏi
* [ ] Chọn được đáp án
* [ ] Nộp bài thành công
* [ ] Hiển thị:

  * số câu đúng
  * điểm số
  * chi tiết đúng/sai
* [ ] Không bị lỗi CORS
* [ ] Không lộ đáp án đúng trong `/questions`
* [ ] Code chạy ổn trên máy khác

---

## 🎯 Ghi chú

* Backend và frontend chạy độc lập
* Frontend gọi API qua `http://127.0.0.1:8000`
* Không sử dụng Node.js

---

---

Nếu bạn muốn mình nâng cấp README này lên kiểu **pro hơn (có hình minh họa, flow diagram, bonus điểm)** thì nói mình làm thêm cho 👍
