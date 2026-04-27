import { useParams, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { TopicsContext } from "../context/TopicsContext";
import { QuestionCard } from "../components/QuestionCard";

export function TopicPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { topics } = useContext(TopicsContext);

  const topic = topics.find(t => t.id === id);

  if (!topic) {
    return <h2>Тема не найдена</h2>;
  }

  return (
    <div>
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Назад
      </button>

      <h2>{topic.title}</h2>

      {topic.questions.map((q, i) => (
        <QuestionCard key={i} question={q} index={i} topicId={id} />
      ))}
    </div>
  );
}