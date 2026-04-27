import { createContext, useState } from "react";

export const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const [done, setDone] = useState(() => {
    return JSON.parse(localStorage.getItem("progress") || "{}");
  });

  function markDone(topicId, index) {
    setDone(prev => {
      const updated = {
        ...prev,
        [topicId]: {
          ...prev[topicId],
          [index]: !prev[topicId]?.[index]   // переключение true/false
        }
      };

      localStorage.setItem("progress", JSON.stringify(updated));
      return updated;
    });
  }

  return (
    <ProgressContext.Provider value={{ done, markDone }}>
      {children}
    </ProgressContext.Provider>
  );
}