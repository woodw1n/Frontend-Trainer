import { topics } from "../data";
import { createContext } from "react";


export const TopicsContext = createContext(null);

export function TopicsProvider({ children }) {
  return (
    <TopicsContext.Provider value={{ topics }}>
      {children}
    </TopicsContext.Provider>
  );
}