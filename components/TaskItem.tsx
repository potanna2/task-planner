
import React from 'react';
import { Task, Priority } from '../types';
import { TrashIcon, EditIcon } from './icons';

interface TaskItemProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
}

const priorityColors: { [key in Priority]: string } = {
  [Priority.HIGH]: 'border-red-500',
  [Priority.MEDIUM]: 'border-yellow-500',
  [Priority.LOW]: 'border-green-500',
};

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggleComplete, onDelete, onEdit }) => {
  const priorityColorClass = priorityColors[task.priority];

  return (
    <div className={`flex items-start p-4 bg-white dark:bg-slate-800 rounded-lg shadow-sm border-l-4 ${priorityColorClass} transition-all duration-200`}>
      <div className="flex-shrink-0 pt-1">
        <input
          type="checkbox"
          checked={task.isCompleted}
          onChange={() => onToggleComplete(task.id)}
          className="h-5 w-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
        />
      </div>
      <div className="ml-4 flex-grow">
        <div className="flex justify-between items-center">
          <h3 className={`text-lg font-medium text-slate-900 dark:text-white ${task.isCompleted ? 'line-through text-slate-500 dark:text-slate-400' : ''}`}>
            {task.title}
          </h3>
          <div className="flex items-center space-x-2">
            <button onClick={() => onEdit(task)} className="text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
              <EditIcon />
            </button>
            <button onClick={() => onDelete(task.id)} className="text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors">
              <TrashIcon />
            </button>
          </div>
        </div>
        {task.description && (
          <p className={`mt-1 text-sm text-slate-600 dark:text-slate-400 ${task.isCompleted ? 'line-through' : ''}`}>
            {task.description}
          </p>
        )}
        <div className="mt-2 flex items-center text-xs text-slate-500 dark:text-slate-400">
          <span>{new Date(task.dueDate + 'T00:00:00').toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
          {task.time && <span className="mx-2">|</span>}
          {task.time && <span>{task.time}</span>}
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
