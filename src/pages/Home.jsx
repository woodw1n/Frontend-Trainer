import { useContext } from "react";
import { TopicsContext } from "../context/TopicsContext";
import { Link } from "react-router-dom";

export function Home() {
  const { topics } = useContext(TopicsContext);

  return (
    <div className="home-container">
      <h1 className="home-title">Темы</h1>
      <p className="home-subtitle">Выбери тему и начни изучение</p>

      <div className="topics-grid">
        {topics.map(t => (
          <Link key={t.id} to={`/topic/${t.id}`} className="topic-card">
            <h3>{t.title}</h3>
            <p>{t.questions.length} вопросов</p>
          </Link>
        ))}
      </div>
    </div>
  );
}