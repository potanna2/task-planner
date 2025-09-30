
import { Task } from '../types';

const STORAGE_KEY = 'taskPlannerTasks';

/**
 * NOTE: This service uses localStorage to persist data for demonstration purposes.
 * In a production application, you would replace these functions with API calls
 * to a backend service connected to Google Sheets, AppSheet, or another database.
 */

export const getTasks = (): Task[] => {
  try {
    const tasksJson = localStorage.getItem(STORAGE_KEY);
    if (tasksJson) {
      // Basic validation to ensure it's an array
      const parsed = JSON.parse(tasksJson);
      return Array.isArray(parsed) ? parsed : [];
    }
  } catch (error) {
    console.error("Failed to parse tasks from localStorage", error);
  }
  return [];
};

export const saveTasks = (tasks: Task[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error("Failed to save tasks to localStorage", error);
  }
};
