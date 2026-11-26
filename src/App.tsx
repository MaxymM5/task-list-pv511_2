// src/App.tsx
import { useState, useEffect, useMemo } from "react";
import { Header } from "./components/Header";
import { TaskForm } from "./components/TaskForm";
import { Counter } from "./components/Counter";
import { TodoList } from "./components/TodoList";
import type { Task, Priority, FilterStatus } from "./types";

const STORAGE_KEY = "tasks_pv511";

// Базові демонстраційні дані для першого відкриття
const INITIAL_TASKS: Task[] = [
  {
    id: 1,
    text: "Опанувати декомпозицію компонентів у React",
    completed: true,
    priority: "normal",
    date: "2026-11-12",
  },
  {
    id: 2,
    text: "Вивчити роботу з хуками useState, useEffect та useRef",
    completed: false,
    priority: "high",
    date: "2026-11-13",
  },
  {
    id: 3,
    text: "Створити завершений додаток Task List із збереженням у LocalStorage",
    completed: false,
    priority: "low",
    date: "2026-11-20",
  },
];

export function App() {
  // 1. Стан завдань з лінивою ініціалізацією з LocalStorage
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : INITIAL_TASKS;
    } catch (e) {
      console.error("Не вдалося завантажити завдання з LocalStorage:", e);
      return INITIAL_TASKS;
    }
  });

  // 2. Стан активного фільтра
  const [filter, setFilter] = useState<FilterStatus>("all");

  // 3. Автозбереження у LocalStorage при зміні tasks
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (e) {
      console.error("Не вдалося зберегти завдання в LocalStorage:", e);
    }
  }, [tasks]);

  // 4. Оновлення заголовка вкладки браузера
  const totalCount = tasks.length;
  const completedCount = tasks.filter((t) => t.completed).length;
  const activeCount = totalCount - completedCount;

  useEffect(() => {
    document.title =
      activeCount > 0
        ? `(${activeCount}) Завдань залишилось | Task List`
        : "Всі справи виконано! 🎉 | Task List";
  }, [activeCount]);

  // 5. Операція додавання нового завдання
  const handleAddTask = (taskData: {
    text: string;
    priority: Priority;
    date: string;
  }) => {
    const newTask: Task = {
      id: Date.now(),
      text: taskData.text,
      priority: taskData.priority,
      date: taskData.date || undefined,
      completed: false,
    };

    setTasks((prev) => [newTask, ...prev]);
  };

  // 6. Операція перемикання статусу (Toggle) — імутабельно через .map()
  const handleToggleTask = (id: number | string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // 7. Операція видалення завдання (Delete) — імутабельно через .filter()
  const handleDeleteTask = (id: number | string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  // 8. Похідний стан: відфільтрований список задач (Derived State)
  const displayedTasks = useMemo(() => {
    if (filter === "active") return tasks.filter((t) => !t.completed);
    if (filter === "completed") return tasks.filter((t) => t.completed);
    return tasks;
  }, [tasks, filter]);

  return (
    <main className="app-container">
      <Header />
      <TaskForm onAddTask={handleAddTask} />
      <Counter
        total={totalCount}
        completed={completedCount}
        currentFilter={filter}
        onFilterChange={setFilter}
      />
      <TodoList
        tasks={displayedTasks}
        onToggleTask={handleToggleTask}
        onDeleteTask={handleDeleteTask}
      />
    </main>
  );
}

export default App;