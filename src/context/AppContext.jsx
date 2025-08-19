import React, { createContext, useContext, useMemo, useState } from "react";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Étudier React (2h)", completed: false, tag: "Études" },
    { id: 2, title: "Rédiger CV & LinkedIn", completed: false, tag: "Carrière" },
    { id: 3, title: "Projet StudyBuddy (UI)", completed: true, tag: "Projet" },
  ]);

  const [skills, setSkills] = useState([
    { id: 1, name: "React", level: 62 },
    { id: 2, name: "JavaScript", level: 74 },
    { id: 3, name: "CSS", level: 68 },
    { id: 4, name: "Git", level: 55 },
  ]);

  const toggleTask = (id) =>
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );

  const addTask = (title) =>
    setTasks((prev) => [{ id: Date.now(), title, completed: false, tag: "Général" }, ...prev]);

  const value = useMemo(
    () => ({ tasks, toggleTask, addTask, skills, setSkills }),
    [tasks, skills]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => useContext(AppContext);
