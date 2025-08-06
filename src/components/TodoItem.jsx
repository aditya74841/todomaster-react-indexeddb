// src/components/TodoItem.jsx
import React, { useState } from 'react';

const TodoItem = ({ todo, onUpdate, onDelete, onToggle }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleSave = async () => {
    if (!editTitle.trim()) {
      return;
    }

    try {
      setIsUpdating(true);
      await onUpdate(todo.id, {
        title: editTitle,
        description: editDescription
      });
      setIsEditing(false);
    } catch (error) {
      console.error('Failed to update todo:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleCancel = () => {
    setEditTitle(todo.title);
    setEditDescription(todo.description);
    setIsEditing(false);
  };

  const handleToggle = async () => {
    try {
      await onToggle(todo.id);
    } catch (error) {
      console.error('Failed to toggle todo:', error);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      try {
        await onDelete(todo.id);
      } catch (error) {
        console.error('Failed to delete todo:', error);
      }
    }
  };

  return (
    <div className={`
      group animate-slide-up bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg border transition-all duration-300 hover:shadow-xl mb-4 overflow-hidden
      ${todo.isCompleted 
        ? 'border-green-300/50 dark:border-green-600/50 bg-gradient-to-r from-green-50/80 to-emerald-50/80 dark:from-green-900/20 dark:to-emerald-900/20' 
        : 'border-gray-200/50 dark:border-gray-700/50 hover:border-blue-300/60 dark:hover:border-blue-600/60 hover:bg-blue-50/30 dark:hover:bg-blue-900/10'
      }
    `}>
      {/* Progress Indicator */}
      <div className={`
        h-1.5 w-full transition-all duration-300
        ${todo.isCompleted 
          ? 'bg-gradient-to-r from-green-500 to-emerald-500' 
          : 'bg-gradient-to-r from-yellow-400 to-orange-400'
        }
      `} />

      <div className="p-6">
        {isEditing ? (
          // Edit Mode - Enhanced Design
          <div className="space-y-6">
            {/* Edit Header */}
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </div>
              <div>
                <h5 className="font-semibold text-gray-800 dark:text-white">Edit Task</h5>
                <p className="text-sm text-gray-500 dark:text-gray-400">Make changes to your todo</p>
              </div>
            </div>

            {/* Edit Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                maxLength={100}
                className="w-full px-4 py-3 bg-gray-50/80 dark:bg-gray-700/80 border border-gray-300 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white font-medium text-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 backdrop-blur-sm"
                placeholder="Enter task title..."
              />
              <div className="mt-1 text-xs text-gray-500 dark:text-gray-400 text-right">
                {editTitle.length}/100
              </div>
            </div>
            
            {/* Edit Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Description <span className="text-gray-500 font-normal">(Optional)</span>
              </label>
              <textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                rows={3}
                maxLength={500}
                className="w-full px-4 py-3 bg-gray-50/80 dark:bg-gray-700/80 border border-gray-300 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-vertical backdrop-blur-sm"
                placeholder="Add more details..."
              />
              <div className="mt-1 text-xs text-gray-500 dark:text-gray-400 text-right">
                {editDescription.length}/500
              </div>
            </div>
            
            {/* Edit Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200/50 dark:border-gray-700/50">
              <button 
                onClick={handleSave}
                disabled={isUpdating || !editTitle.trim()}
                className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-medium py-3 px-4 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
              >
                {isUpdating ? (
                  <>
                    <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Save Changes</span>
                  </>
                )}
              </button>
              
              <button 
                onClick={handleCancel}
                disabled={isUpdating}
                className="flex-1 sm:flex-initial bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-medium py-3 px-4 rounded-xl transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                <span>Cancel</span>
              </button>
            </div>
          </div>
        ) : (
          // Display Mode - Enhanced Design
          <div>
            {/* Todo Header */}
            <div className="flex items-start space-x-4 mb-4">
              {/* Custom Checkbox */}
              <div className="flex-shrink-0 mt-1">
                <label className="inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={todo.isCompleted}
                    onChange={handleToggle}
                    className="sr-only"
                  />
                  <div className={`
                    w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 hover:scale-110
                    ${todo.isCompleted 
                      ? 'bg-green-500 border-green-500 dark:bg-green-600 dark:border-green-600' 
                      : 'border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400'
                    }
                  `}>
                    {todo.isCompleted && (
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                </label>
              </div>
              
              {/* Title and Status */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className={`
                    text-lg font-semibold transition-all duration-200 break-words
                    ${todo.isCompleted 
                      ? 'line-through text-gray-500 dark:text-gray-400' 
                      : 'text-gray-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400'
                    }
                  `}>
                    {todo.title}
                  </h4>
                  
                  {/* Enhanced Status Badge */}
                  <div className={`
                    px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide flex items-center space-x-1 transition-all duration-200
                    ${todo.isCompleted 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300 shadow-green-200/50 dark:shadow-green-800/50' 
                      : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300 shadow-yellow-200/50 dark:shadow-yellow-800/50'
                    } shadow-lg
                  `}>
                    <div className={`w-2 h-2 rounded-full ${todo.isCompleted ? 'bg-green-500' : 'bg-yellow-500'}`} />
                    <span>{todo.isCompleted ? 'Completed' : 'Pending'}</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Description */}
            {todo.description && (
              <div className="ml-10 mb-6">
                <p className={`
                  text-base leading-relaxed transition-all duration-200
                  ${todo.isCompleted 
                    ? 'line-through text-gray-500 dark:text-gray-400' 
                    : 'text-gray-600 dark:text-gray-300'
                  }
                `}>
                  {todo.description}
                </p>
              </div>
            )}
            
            {/* Enhanced Timestamps */}
            <div className="ml-10 mb-6 bg-gray-50/80 dark:bg-gray-700/80 rounded-xl p-4 backdrop-blur-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                  <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/50 rounded-lg flex items-center justify-center">
                    <svg className="w-4 h-4 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium text-gray-800 dark:text-gray-200">Created</p>
                    <p className="text-xs">{new Date(todo.createdAt).toLocaleString()}</p>
                  </div>
                </div>
                
                {todo.updatedAt !== todo.createdAt && (
                  <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                    <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/50 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-gray-800 dark:text-gray-200">Updated</p>
                      <p className="text-xs">{new Date(todo.updatedAt).toLocaleString()}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            {/* Enhanced Action Buttons */}
            <div className="ml-10 flex flex-wrap gap-3 pt-4 border-t border-gray-200/50 dark:border-gray-700/50">
              <button
                onClick={() => setIsEditing(true)}
                className="inline-flex items-center space-x-2 px-4 py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                <span>Edit Task</span>
              </button>
              
              <button
                onClick={handleToggle}
                className={`
                  inline-flex items-center space-x-2 px-4 py-2.5 font-medium rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105
                  ${todo.isCompleted 
                    ? 'bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white' 
                    : 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white'
                  }
                `}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={todo.isCompleted ? "M9 15L21 3m0 0H12m9 0v9" : "M5 13l4 4L19 7"} />
                </svg>
                <span>{todo.isCompleted ? 'Mark Pending' : 'Mark Complete'}</span>
              </button>
              
              <button
                onClick={handleDelete}
                className="inline-flex items-center space-x-2 px-4 py-2.5 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-medium rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
                <span>Delete</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TodoItem;
