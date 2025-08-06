// src/hooks/useTodos.js
import { useState, useEffect, useCallback } from 'react';
import { todoService } from '../services/todoService.js';

export const useTodos = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [initialized, setInitialized] = useState(false);

  // Initialize database and load todos
  useEffect(() => {
    const initializeApp = async () => {
      try {
        setLoading(true);
        setError(null);
        
        console.log('Initializing database...');
        await todoService.init();
        console.log('Database initialized successfully');
        
        setInitialized(true);
        
        console.log('Loading todos...');
        const todoList = await todoService.getAllTodos();
        console.log('Todos loaded:', todoList);
        
        setTodos(todoList);
      } catch (err) {
        console.error('Initialization error:', err);
        setError(`Failed to initialize app: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    initializeApp();
  }, []);

  // Add new todo
  const addTodo = useCallback(async (title, description = '') => {
    if (!initialized) {
      throw new Error('Database not initialized');
    }

    try {
      setError(null);
      console.log('Adding todo:', { title, description });
      
      const newTodo = await todoService.addTodo(title, description);
      console.log('Todo added:', newTodo);
      
      setTodos(prevTodos => [newTodo, ...prevTodos]);
      return newTodo;
    } catch (err) {
      console.error('Add todo error:', err);
      const errorMessage = `Failed to add todo: ${err.message}`;
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  }, [initialized]);

  // Update todo
  const updateTodo = useCallback(async (id, updates) => {
    if (!initialized) {
      throw new Error('Database not initialized');
    }

    try {
      setError(null);
      console.log('Updating todo:', { id, updates });
      
      const updatedTodo = await todoService.updateTodo(id, updates);
      console.log('Todo updated:', updatedTodo);
      
      setTodos(prevTodos => 
        prevTodos.map(todo => todo.id === id ? updatedTodo : todo)
      );
      return updatedTodo;
    } catch (err) {
      console.error('Update todo error:', err);
      const errorMessage = `Failed to update todo: ${err.message}`;
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  }, [initialized]);

  // Delete todo
  const deleteTodo = useCallback(async (id) => {
    if (!initialized) {
      throw new Error('Database not initialized');
    }

    try {
      setError(null);
      console.log('Deleting todo:', id);
      
      await todoService.deleteTodo(id);
      console.log('Todo deleted:', id);
      
      setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
    } catch (err) {
      console.error('Delete todo error:', err);
      const errorMessage = `Failed to delete todo: ${err.message}`;
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  }, [initialized]);

  // Toggle completion
  const toggleTodo = useCallback(async (id) => {
    if (!initialized) {
      throw new Error('Database not initialized');
    }

    try {
      setError(null);
      console.log('Toggling todo:', id);
      
      const updatedTodo = await todoService.toggleTodoComplete(id);
      console.log('Todo toggled:', updatedTodo);
      
      setTodos(prevTodos => 
        prevTodos.map(todo => todo.id === id ? updatedTodo : todo)
      );
      return updatedTodo;
    } catch (err) {
      console.error('Toggle todo error:', err);
      const errorMessage = `Failed to toggle todo: ${err.message}`;
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  }, [initialized]);

  // Refresh todos
  const refreshTodos = useCallback(async () => {
    if (!initialized) return;

    try {
      setLoading(true);
      setError(null);
      const todoList = await todoService.getAllTodos();
      setTodos(todoList);
    } catch (err) {
      console.error('Refresh todos error:', err);
      setError(`Failed to refresh todos: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }, [initialized]);

  return {
    todos,
    loading,
    error,
    initialized,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    refreshTodos
  };
};
