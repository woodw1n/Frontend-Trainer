import { useState, useContext } from "react";
import { ProgressContext } from "../context/ProgressContext";

export function QuestionCard({ question, index, topicId }) {
  const [show, setShow] = useState(false);
  const { done, markDone } = useContext(ProgressContext);

  const isDone = done[topicId]?.[index];

  return (
    <div className="question-card">
      <div className="question-text">{question.q}</div>

      <button
        className="toggle-answer-btn"
        onClick={() => setShow(s => !s)}
      >
        {show ? "Скрыть ответ" : "Показать ответ"}
      </button>

      {show && <p className="answer-text">{question.a}</p>}

      <button
        className={isDone ? "button-learned" : "button-default"}
        onClick={() => markDone(topicId, index)}
      >
        {isDone ? "Изучено ✓" : "Отметить как изучено"}
      </button>
    </div>
  );
}