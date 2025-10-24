import { useEffect, useState } from "react";
import { storage } from "../utils/storage";

export default function useTasks() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const saved = storage.get("tasks") || [];
    setTasks(saved);
  }, []);

  useEffect(() => {
    storage.set("tasks", tasks);
  }, [tasks]);

  const addTask = (text) => {
    const newTask = {
      id: Date.now(),
      text,
      completed: false,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setTasks([...tasks, newTask]);
  };

  const updateTask = (id, newText) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, text: newText, updatedAt: Date.now() } : t
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id
          ? { ...t, completed: !t.completed, updatedAt: Date.now() }
          : t
      )
    );
  };

  return { tasks, addTask, updateTask, deleteTask, toggleComplete };
}
