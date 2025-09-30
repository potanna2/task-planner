
import React from 'react';
import { Task } from '../types';
import TaskItem from './TaskItem';
import { PlusIcon } from './icons';

interface TaskListProps {
  tasks: Task[];
  selectedDate: Date;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
  onAddTask: () => void;
  filterIncomplete: boolean;
  onFilterChange: (value: boolean) => void;
}

const TaskList: React.FC<TaskListProps> = ({
  tasks,
  selectedDate,
  onToggleComplete,
  onDelete,
  onEdit,
  onAddTask,
  filterIncomplete,
  onFilterChange
}) => {
  const selectedDateString = `${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, '0')}-${String(selectedDate.getDate()).padStart(2, '0')}`;

  const filteredTasks = tasks
    .filter(task => task.dueDate === selectedDateString)
    .filter(task => filterIncomplete ? !task.isCompleted : true)
    .sort((a, b) => {
      const timeA = a.time ? a.time.replace(':', '') : '2400';
      const timeB = b.time ? b.time.replace(':', '') : '2400';
      return parseInt(timeA) - parseInt(timeB);
    });

  return (
    <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-lg">
      <div className="flex justify-between items-center mb-4 border-b border-slate-200 dark:border-slate-700 pb-4">
        <div>
           <h2 className="text-xl font-bold text-slate-900 dark:text-white">Tasks for</h2>
           <p className="text-sm text-slate-500 dark:text-slate-400">
             {selectedDate.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
           </p>
        </div>
        <button
          onClick={onAddTask}
          className="flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition-transform transform hover:scale-105"
        >
          <PlusIcon className="w-5 h-5 mr-2" />
          <span>Add Task</span>
        </button>
      </div>

      <div className="flex justify-end items-center mb-4">
        <label htmlFor="filter" className="text-sm font-medium text-slate-700 dark:text-slate-300 mr-2">
          Show only incomplete tasks
        </label>
        <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
            <input type="checkbox" name="toggle" id="toggle" checked={filterIncomplete} onChange={(e) => onFilterChange(e.target.checked)} className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"/>
            <label htmlFor="toggle" className="toggle-label block overflow-hidden h-6 rounded-full bg-gray-300 dark:bg-slate-600 cursor-pointer"></label>
        </div>
         <style>{`.toggle-checkbox:checked { right: 0; border-color: #4f46e5; } .toggle-checkbox:checked + .toggle-label { background-color: #4f46e5; }`}</style>
      </div>
      
      <div className="space-y-3 h-[45vh] md:h-auto md:max-h-[60vh] overflow-y-auto pr-2">
        {filteredTasks.length > 0 ? (
          filteredTasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onToggleComplete={onToggleComplete}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))
        ) : (
          <div className="text-center py-10">
            <p className="text-slate-500 dark:text-slate-400">No tasks for this day.</p>
            <p className="text-sm text-slate-400 dark:text-slate-500">Click "Add Task" to create one.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskList;
