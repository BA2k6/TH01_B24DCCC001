import { useState } from "react";
import "./Quiz.css";  

const questions = [
  {
    question: "ReactJS dùng để làm gì?",
    options: ["Mobile App", "Web UI", "Hệ điều hành", "Cơ sở dữ liệu"],
    answer: "Web UI",
  },
  {
    question: "Props trong React là gì?",
    options: ["Trạng thái", "Thuộc tính truyền vào", "API", "CSS"],
    answer: "Thuộc tính truyền vào",
  },
  {
    question: "State dùng để?",
    options: [
      "Quản lý dữ liệu thay đổi",
      "Định nghĩa component",
      "Kết nối backend",
      "Trang trí giao diện",
    ],
    answer: "Quản lý dữ liệu thay đổi",
  },
];

function QuizApp() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);

  const handleAnswer = (option) => {
    const correct = option === questions[current].answer;
    if (correct) setScore(score + 1);
    setCurrent(current + 1);
  };

  return (
    <div className="quiz-container">
      <h2>Bài 5: Quiz App</h2>
      {current < questions.length ? (
        <div>
          <h3>{questions[current].question}</h3>
          <div className="options">
            {questions[current].options.map((opt, idx) => (
              <button key={idx} onClick={() => handleAnswer(opt)}>
                {opt}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <h3>Bạn trả lời đúng {score}/{questions.length} câu</h3>
      )}
    </div>
  );
}

export default QuizApp;
