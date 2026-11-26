// src/components/TodoList.tsx
import type { Task } from "../types";
import { TodoItem } from "./TodoItem";

interface TodoListProps {
  tasks: Task[];
  onToggleTask: (id: number | string) => void;
  onDeleteTask: (id: number | string) => void;
}

export function TodoList({ tasks, onToggleTask, onDeleteTask }: TodoListProps) {
  // Відображення стану порожнього списку, якщо немає завдань
  if (tasks.length === 0) {
    return (
      <div className="todo-list-empty">
        <div className="todo-list-empty__icon">✨</div>
        <h3 className="todo-list-empty__title">Завдань не знайдено</h3>
        <p className="todo-list-empty__subtitle">
          У цьому списку поки що немає справ. Додайте нове завдання вище!
        </p>
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          onToggleTask={onToggleTask}
          onDeleteTask={onDeleteTask}
        />
      ))}
    </ul>
  );
}