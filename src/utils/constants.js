// src/utils/constants.js
export const DB_CONFIG = {
    name: 'TodoAppDB',
    version: 1,
    storeName: 'todos'
  };
  
  // Todo data structure
  export const createTodo = (title, description) => ({
    id: Date.now() + Math.random(), // Simple ID generation
    title: title.trim(),
    description: description.trim(),
    isCompleted: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  });
  