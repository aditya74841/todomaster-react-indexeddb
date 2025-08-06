// src/App.jsx
import React, { useState, useEffect } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { useTodos } from './hooks/useTodos';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import './App.css';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const {
    todos,
    loading,
    error,
    initialized,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    refreshTodos
  } = useTodos();

  // Initialize dark mode
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  // Toggle dark mode
  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
    
    // toast.success(`Switched to ${newDarkMode ? 'dark' : 'light'} mode`, {
    //   icon: newDarkMode ? '🌙' : '☀️',
    // });
  };

  // Enhanced handlers with toast notifications
  const handleAddTodo = async (title, description) => {
    try {
      await addTodo(title, description);
      toast.success('Todo added successfully!', {
        icon: '✅',
        duration: 3000,
      });
    } catch (error) {
      toast.error('Failed to add todo. Please try again.', {
        icon: '❌',
      });
      throw error;
    }
  };

  const handleUpdateTodo = async (id, updates) => {
    try {
      await updateTodo(id, updates);
      toast.success('Todo updated successfully!', {
        icon: '📝',
        duration: 2000,
      });
    } catch (error) {
      toast.error('Failed to update todo. Please try again.', {
        icon: '❌',
      });
      throw error;
    }
  };

  const handleDeleteTodo = async (id) => {
    try {
      await deleteTodo(id);
      toast.success('Todo deleted successfully!', {
        icon: '🗑️',
        duration: 2000,
      });
    } catch (error) {
      toast.error('Failed to delete todo. Please try again.', {
        icon: '❌',
      });
      throw error;
    }
  };

  const handleToggleTodo = async (id) => {
    try {
      await toggleTodo(id);
      toast.success('Todo status updated!', {
        icon: '🔄',
        duration: 1500,
      });
    } catch (error) {
      toast.error('Failed to toggle todo. Please try again.', {
        icon: '❌',
      });
      throw error;
    }
  };

  // Loading state
  if (loading && !initialized) {
    return (
      <div className="w-screen h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-2">
            🔄 Initializing Todo App...
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Setting up IndexedDB database...
          </p>
        </div>
      </div>
    );
  }

  // Error state
  if (error && !initialized) {
    return (
      <div className="w-screen h-screen bg-gradient-to-br from-red-50 to-pink-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 text-center">
          <div className="w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4">
            ❌ Initialization Failed
          </h2>
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-6">
            <p className="text-red-800 dark:text-red-200 text-sm">
              <strong>Error:</strong> {error}
            </p>
          </div>
          <button 
            onClick={() => window.location.reload()}
            className="btn-primary w-full"
          >
            🔄 Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="full-width-container bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-slate-900 dark:to-gray-800">
      {/* Toast Container */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: darkMode ? '#374151' : '#ffffff',
            color: darkMode ? '#ffffff' : '#111827',
            border: darkMode ? '1px solid #4B5563' : '1px solid #E5E7EB',
          },
          success: {
            style: {
              background: darkMode ? '#065F46' : '#D1FAE5',
              color: darkMode ? '#A7F3D0' : '#065F46',
              border: darkMode ? '1px solid #10B981' : '1px solid #10B981',
            },
          },
          error: {
            style: {
              background: darkMode ? '#7F1D1D' : '#FEE2E2',
              color: darkMode ? '#FCA5A5' : '#7F1D1D',
              border: darkMode ? '1px solid #EF4444' : '1px solid #EF4444',
            },
          },
        }}
      />

      {/* Full Width Header */}
      <header className="w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200/50 dark:border-gray-700/50 sticky top-0 z-50 shadow-sm">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-4">
          <div className="flex items-center justify-between">
            {/* Logo and Title */}
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v11a2 2 0 002 2h2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  TodoMaster
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400 hidden sm:block">
                  Organize your life, achieve your goals
                </p>
              </div>
            </div>

            {/* Stats and Controls */}
            <div className="flex items-center space-x-4">
              {/* Live Stats */}
              <div className="hidden lg:flex items-center space-x-6 bg-white/50 dark:bg-gray-800/50 rounded-2xl px-6 py-3 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Total: <span className="text-blue-600 dark:text-blue-400 font-bold">{todos.length}</span>
                  </span>
                </div>
                <div className="w-px h-4 bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Pending: <span className="text-yellow-600 dark:text-yellow-400 font-bold">{todos.filter(t => !t.isCompleted).length}</span>
                  </span>
                </div>
                <div className="w-px h-4 bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Done: <span className="text-green-600 dark:text-green-400 font-bold">{todos.filter(t => t.isCompleted).length}</span>
                  </span>
                </div>
              </div>

              {/* Dark Mode Toggle */}
              <button
                onClick={toggleDarkMode}
                className="p-3 rounded-2xl bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm shadow-lg border border-gray-200/50 dark:border-gray-700/50 hover:scale-105 transition-all duration-200"
                aria-label="Toggle dark mode"
              >
                {darkMode ? (
                  <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5 text-gray-700" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content - True Full Width */}
      <main className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-6">
        {/* Error Banner */}
        {error && (
          <div className="mb-6 bg-red-50/80 dark:bg-red-900/20 backdrop-blur-sm border border-red-200 dark:border-red-800 rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-red-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-red-800 dark:text-red-200">
                <strong>⚠️ Error:</strong> {error}
              </span>
            </div>
            <button 
              onClick={() => {
                refreshTodos();
                toast.loading('Refreshing todos...', { duration: 1000 });
              }}
              className="ml-4 px-3 py-1 bg-red-100 dark:bg-red-800 text-red-800 dark:text-red-200 rounded-xl hover:bg-red-200 dark:hover:bg-red-700 transition-colors duration-200 text-sm"
            >
              🔄 Retry
            </button>
          </div>
        )}

        {/* Grid Layout - Full Width */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 lg:gap-8 min-h-[calc(100vh-140px)]">
          {/* Left Sidebar - Form */}
          <div className="xl:col-span-4 2xl:col-span-3">
            <div className="sticky top-28 space-y-6">
              <TodoForm onAddTodo={handleAddTodo} />
              
              {/* Mobile Stats Card */}
              <div className="xl:hidden bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 dark:border-gray-700/50 p-6">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 flex items-center">
                  <svg className="w-5 h-5 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  Quick Overview
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                    <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{todos.length}</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Total</div>
                  </div>
                  <div className="text-center p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl">
                    <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{todos.filter(t => !t.isCompleted).length}</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Pending</div>
                  </div>
                  <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-xl">
                    <div className="text-2xl font-bold text-green-600 dark:text-green-400">{todos.filter(t => t.isCompleted).length}</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Done</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content - Todo List */}
          <div className="xl:col-span-8 2xl:col-span-9">
            <TodoList
              todos={todos}
              loading={loading}
              onUpdate={handleUpdateTodo}
              onDelete={handleDeleteTodo}
              onToggle={handleToggleTodo}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
