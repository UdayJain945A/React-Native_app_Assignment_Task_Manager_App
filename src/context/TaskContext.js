import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { fetchTodos } from '../services/api';
import { saveTasks, loadTasks } from '../services/storage';
import { generateId } from '../utils/helpers';

const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load tasks on mount: from storage first, then API if empty
  useEffect(() => {
    (async () => {
      setIsLoading(true);
      try {
        const storedTasks = await loadTasks();
        if (storedTasks && storedTasks.length > 0) {
          setTasks(storedTasks);
        } else {
          // First launch — seed from API
          const apiTasks = await fetchTodos(15);
          setTasks(apiTasks);
          await saveTasks(apiTasks);
        }
      } catch (error) {
        console.error('Error initializing tasks:', error);
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  // Persist whenever tasks change (skip initial empty state)
  const persistTasks = useCallback(async (updatedTasks) => {
    setTasks(updatedTasks);
    await saveTasks(updatedTasks);
  }, []);

  const addTask = useCallback(async (taskData) => {
    const newTask = {
      ...taskData,
      id: generateId(),
      completed: false,
      source: 'user',
      createdAt: new Date().toISOString(),
    };
    const updatedTasks = [newTask, ...tasks];
    await persistTasks(updatedTasks);
    return newTask;
  }, [tasks, persistTasks]);

  const editTask = useCallback(async (taskId, updates) => {
    const updatedTasks = tasks.map((task) =>
      task.id === taskId ? { ...task, ...updates } : task
    );
    await persistTasks(updatedTasks);
  }, [tasks, persistTasks]);

  const deleteTask = useCallback(async (taskId) => {
    const updatedTasks = tasks.filter((task) => task.id !== taskId);
    await persistTasks(updatedTasks);
  }, [tasks, persistTasks]);

  const toggleTaskStatus = useCallback(async (taskId) => {
    const updatedTasks = tasks.map((task) =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    );
    await persistTasks(updatedTasks);
  }, [tasks, persistTasks]);

  const getTaskById = useCallback((taskId) => {
    return tasks.find((task) => task.id === taskId);
  }, [tasks]);

  return (
    <TaskContext.Provider
      value={{
        tasks,
        isLoading,
        addTask,
        editTask,
        deleteTask,
        toggleTaskStatus,
        getTaskById,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) throw new Error('useTasks must be used within TaskProvider');
  return context;
};
