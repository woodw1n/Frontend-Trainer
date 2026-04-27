import { BrowserRouter, Routes, Route } from "react-router-dom";
import { TopicsProvider } from "./context/TopicsContext";
import { ProgressProvider } from "./context/ProgressContext";
import { Home } from "./pages/Home";
import { TopicPage } from "./pages/TopicPage";
import "./App.css";
export default function App() {
  return (
    <TopicsProvider>
      <ProgressProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/topic/:id" element={<TopicPage />} />
          </Routes>
        </BrowserRouter>
      </ProgressProvider>
    </TopicsProvider>
  );
}