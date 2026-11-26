// src/types/index.ts

// Можливі рівні пріоритету завдання
export type Priority = "low" | "normal" | "high";

// Можливі режими фільтрації завдань
export type FilterStatus = "all" | "active" | "completed";

// Інтерфейс окремого завдання
export interface Task {
  id: number | string;
  text: string;
  completed: boolean;
  priority: Priority;
  date?: string; // Формат 'YYYY-MM-DD'
  isOverdue?: boolean;
}