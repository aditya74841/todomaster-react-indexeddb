// src/components/TodoForm.jsx
import React, { useState } from 'react';

const TodoForm = ({ onAddTodo }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!title.trim()) {
      return;
    }

    if (isSubmitting) return;

    try {
      setIsSubmitting(true);
      await onAddTodo(title, description);
      setTitle('');
      setDescription('');
    } catch (error) {
      console.error('Failed to add todo:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <form 
        onSubmit={handleSubmit} 
        className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 p-6 lg:p-8 transition-all duration-300 hover:shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center mb-6">
          <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white">
              Add New Task
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Create a new todo item
            </p>
          </div>
        </div>
        
        {/* Title Input */}
        <div className="mb-6">
          <label 
            htmlFor="title" 
            className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3"
          >
            Title <span className="text-red-500">*</span>
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What needs to be done?"
            disabled={isSubmitting}
            maxLength={100}
            className="w-full px-4 py-4 bg-gray-50/80 dark:bg-gray-700/80 border border-gray-300 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-base"
          />
          <div className="mt-2 flex justify-between items-center text-xs">
            <span className="text-gray-500 dark:text-gray-400">
              Keep it short and clear
            </span>
            <span className={`${title.length > 80 ? 'text-orange-500' : 'text-gray-500'} dark:text-gray-400 font-medium`}>
              {title.length}/100
            </span>
          </div>
        </div>

        {/* Description Input */}
        <div className="mb-8">
          <label 
            htmlFor="description" 
            className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3"
          >
            Description <span className="text-gray-500 font-normal">(Optional)</span>
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add more details about your task..."
            disabled={isSubmitting}
            rows={4}
            maxLength={500}
            className="w-full px-4 py-4 bg-gray-50/80 dark:bg-gray-700/80 border border-gray-300 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-vertical disabled:opacity-50 disabled:cursor-not-allowed text-base"
          />
          <div className="mt-2 flex justify-between items-center text-xs">
            <span className="text-gray-500 dark:text-gray-400">
              Additional context for your todo
            </span>
            <span className={`${description.length > 400 ? 'text-orange-500' : 'text-gray-500'} dark:text-gray-400 font-medium`}>
              {description.length}/500
            </span>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={!title.trim() || isSubmitting}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-3 text-lg shadow-lg hover:shadow-xl transform hover:scale-[1.02] disabled:transform-none"
        >
          {isSubmitting ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Adding Task...</span>
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              <span>Add Task</span>
            </>
          )}
        </button>

        {/* Keyboard Shortcut Hint */}
        {/* <div className="mt-4 text-center">
          <span className="text-xs text-gray-500 dark:text-gray-400">
            Press <kbd className="px-2 py-1 text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-200 rounded-lg dark:bg-gray-600 dark:text-gray-100 dark:border-gray-500">Ctrl + Enter</kbd> to add quickly
          </span>
        </div> */}
      </form>
    </div>
  );
};

export default TodoForm;
