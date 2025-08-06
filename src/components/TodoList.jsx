// src/components/TodoList.jsx
import React from 'react';
import TodoItem from './TodoItem';

const TodoList = ({ todos, loading, onUpdate, onDelete, onToggle }) => {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mb-6"></div>
        <p className="text-gray-600 dark:text-gray-400 text-lg font-medium">Loading your todos...</p>
        <p className="text-gray-500 dark:text-gray-500 text-sm mt-2">This won't take long</p>
      </div>
    );
  }

  if (todos.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 rounded-full flex items-center justify-center">
          <svg className="w-16 h-16 text-blue-500 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v11a2 2 0 002 2h2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
        </div>
        <h3 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
          Ready to get organized?
        </h3>
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
          Start by adding your first todo task. Break down your goals into manageable steps.
        </p>
        <div className="inline-flex items-center px-4 py-2 bg-blue-50 dark:bg-blue-900/20 rounded-full text-blue-600 dark:text-blue-400 text-sm font-medium">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
          Use the form on the left to get started
        </div>
      </div>
    );
  }

  const completedTodos = todos.filter(todo => todo.isCompleted);
  const pendingTodos = todos.filter(todo => !todo.isCompleted);

  return (
    <div className="space-y-8">
      {/* Enhanced Statistics Card */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl p-6 border border-blue-200 dark:border-blue-700 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <h3 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center">
            <svg className="w-7 h-7 mr-3 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v11a2 2 0 002 2h2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
            Your Tasks
          </h3>
          
          <div className="grid grid-cols-3 gap-6 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row sm:items-center">
              <div className="w-4 h-4 bg-blue-500 rounded-full mr-0 sm:mr-2 mx-auto sm:mx-0 mb-1 sm:mb-0"></div>
              <div>
                <div className="text-2xl font-bold text-gray-800 dark:text-white">{todos.length}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Total</div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center">
              <div className="w-4 h-4 bg-yellow-500 rounded-full mr-0 sm:mr-2 mx-auto sm:mx-0 mb-1 sm:mb-0"></div>
              <div>
                <div className="text-2xl font-bold text-yellow-600">{pendingTodos.length}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Pending</div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center">
              <div className="w-4 h-4 bg-green-500 rounded-full mr-0 sm:mr-2 mx-auto sm:mx-0 mb-1 sm:mb-0"></div>
              <div>
                <div className="text-2xl font-bold text-green-600">{completedTodos.length}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Done</div>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        {todos.length > 0 && (
          <div className="mt-4">
            <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
              <span>Progress</span>
              <span>{Math.round((completedTodos.length / todos.length) * 100)}% Complete</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${(completedTodos.length / todos.length) * 100}%` }}
              ></div>
            </div>
          </div>
        )}
      </div>

      {/* Pending Todos Section */}
      {pendingTodos.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <div className="w-1 h-8 bg-yellow-500 rounded-full mr-4"></div>
              <h4 className="text-xl font-bold text-gray-800 dark:text-white">
                Pending Tasks ({pendingTodos.length})
              </h4>
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              {pendingTodos.length === 1 ? 'One task to complete' : `${pendingTodos.length} tasks remaining`}
            </div>
          </div>
          <div className="grid gap-4">
            {pendingTodos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onUpdate={onUpdate}
                onDelete={onDelete}
                onToggle={onToggle}
              />
            ))}
          </div>
        </div>
      )}

      {/* Completed Todos Section */}
      {completedTodos.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <div className="w-1 h-8 bg-green-500 rounded-full mr-4"></div>
              <h4 className="text-xl font-bold text-gray-800 dark:text-white">
                Completed Tasks ({completedTodos.length})
              </h4>
            </div>
            <div className="text-sm text-green-600 dark:text-green-400 font-medium">
              🎉 Well done!
            </div>
          </div>
          <div className="grid gap-4">
            {completedTodos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onUpdate={onUpdate}
                onDelete={onDelete}
                onToggle={onToggle}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TodoList;
