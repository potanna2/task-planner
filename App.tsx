import React, { useState, useEffect, useCallback } from 'react';
import { Task } from './types';
import { getTasks, saveTasks } from './services/taskService';
import Header from './components/Header';
import Calendar from './components/Calendar';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [filterIncomplete, setFilterIncomplete] = useState<boolean>(false);

  useEffect(() => {
    setTasks(getTasks());
  }, []);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const handleDateChange = useCallback((date: Date) => {
    setSelectedDate(date);
  }, []);

  const handleOpenForm = (task?: Task) => {
    setEditingTask(task || null);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingTask(null);
  };

  const handleTaskSubmit = (taskData: Task) => {
    setTasks(prevTasks => {
      const taskExists = prevTasks.some(t => t.id === taskData.id);
      if (taskExists) {
        return prevTasks.map(t => t.id === taskData.id ? taskData : t);
      }
      return [...prevTasks, taskData];
    });
    handleCloseForm();
  };

  const handleToggleComplete = (id: string) => {
    setTasks(prevTasks =>
      prevTasks.map(t => t.id === id ? { ...t, isCompleted: !t.isCompleted } : t)
    );
  };

  const handleDeleteTask = (id: string) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setTasks(prevTasks => prevTasks.filter(t => t.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200">
      <Header />
      <main className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <Calendar 
              selectedDate={selectedDate} 
              onDateChange={handleDateChange} 
              tasks={tasks} 
            />
          </div>
          <div className="lg:col-span-2">
            <TaskList
              tasks={tasks}
              selectedDate={selectedDate}
              onToggleComplete={handleToggleComplete}
              onDelete={handleDeleteTask}
              onEdit={handleOpenForm}
              onAddTask={() => handleOpenForm()}
              filterIncomplete={filterIncomplete}
              onFilterChange={setFilterIncomplete}
            />
          </div>
        </div>
      </main>
      <TaskForm
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        onSubmit={handleTaskSubmit}
        taskToEdit={editingTask}
        selectedDate={selectedDate}
      />
    </div>
  );
};

export default App;
