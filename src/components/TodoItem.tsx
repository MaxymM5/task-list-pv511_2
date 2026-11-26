// src/components/TodoItem.tsx
import type { Task, Priority } from "../types";

interface TodoItemProps {
  task: Task;
  onToggleTask: (id: number | string) => void;
  onDeleteTask: (id: number | string) => void;
}

const PRIORITY_LABELS: Record<Priority, string> = {
  low: "Низький",
  normal: "Звичайний",
  high: "Високий",
};

// Визначаємо поточну дату у форматі YYYY-MM-DD на рівні модуля (React Compiler Purity)
const TODAY_STRING = new Date().toISOString().slice(0, 10);

export function TodoItem({ task, onToggleTask, onDeleteTask }: TodoItemProps) {
  // Динамічний розрахунок простроченості дедлайну
  // Дедлайн прострочено, якщо: задача не виконана, є дата, і ця дата раніше за сьогодні
  const isOverdue = Boolean(
    task.isOverdue ??
      (!task.completed && task.date && task.date < TODAY_STRING)
  );

  // Формування динамічних класів для стилізації станів
  const itemClasses = [
    "todo-item",
    `todo-item--${task.priority}`,
    task.completed ? "todo-item--completed" : "",
    isOverdue ? "todo-item--overdue" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <li className={itemClasses}>
      {/* Чекбокс виконання */}
      <label
        className="todo-item__checkbox-label"
        title={task.completed ? "Позначити як невиконане" : "Позначити як виконане"}
      >
        <input
          type="checkbox"
          className="todo-item__checkbox"
          checked={task.completed}
          onChange={() => onToggleTask(task.id)}
        />
      </label>

      {/* Текстовий вміст та метадані */}
      <div className="todo-item__content">
        <p className="todo-item__text">{task.text}</p>
        <div className="todo-item__meta">
          <span className={`todo-item__badge todo-item__badge--${task.priority}`}>
            {PRIORITY_LABELS[task.priority]}
          </span>

          {task.date && (
            <span
              className={`todo-item__date ${
                isOverdue ? "todo-item__date--overdue" : ""
              }`}
            >
              📅 {task.date}
              {isOverdue && (
                <span className="todo-item__overdue-alert">⚠️ Прострочено</span>
              )}
            </span>
          )}
        </div>
      </div>

      {/* Кнопка видалення завдання */}
      <button
        type="button"
        className="todo-item__delete-btn"
        title="Видалити завдання"
        onClick={() => onDeleteTask(task.id)}
      >
        🗑️
      </button>
    </li>
  );
}