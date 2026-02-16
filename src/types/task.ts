export type Priority = "low" | "medium" | "high";

export interface Task {
  id: string;
  userId?: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: Priority;
  category?: string;
  dueDate?: string; // ISO string
  createdAt: string; // ISO string
  updatedAt: string; // ISO string
  order?: number; // For drag and drop ordering
}

export type FilterType = "all" | "active" | "completed";
export type SortType = "dueDate" | "priority" | "createdAt";
