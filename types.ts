
export enum Priority {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  dueDate: string; // ISO string 'YYYY-MM-DD'
  time?: string; // 'HH:MM'
  priority: Priority;
  isCompleted: boolean;
}
