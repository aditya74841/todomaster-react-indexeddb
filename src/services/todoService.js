// src/services/todoService.js
import { DB_CONFIG, createTodo } from "../utils/constants.js";

class TodoService {
  constructor() {
    this.db = null;
    this.isInitialized = false;
    this.initPromise = null;
  }

  // Initialize database with proper error handling
  async init() {
    // Return existing promise if already initializing
    if (this.initPromise) {
      return this.initPromise;
    }

    this.initPromise = new Promise((resolve, reject) => {
      // Check if IndexedDB is supported
      if (!window.indexedDB) {
        reject(new Error("IndexedDB is not supported in this browser"));
        return;
      }

      const request = indexedDB.open(DB_CONFIG.name, DB_CONFIG.version);

      console.log("The request is ", request);

      request.onerror = () => {
        console.error("Database failed to open:", request.error);
        reject(new Error(`Database failed to open: ${request.error}`));
      };

      request.onsuccess = () => {
        this.db = request.result;
        this.isInitialized = true;
        console.log("Database opened successfully");

        // Handle database errors after opening
        this.db.onerror = (event) => {
          console.error("Database error:", event.target.error);
        };

        resolve(this.db);
      };

      request.onupgradeneeded = (event) => {
        this.db = event.target.result;

        console.log("Creating database schema...");

        // Create object store
        const objectStore = this.db.createObjectStore(DB_CONFIG.storeName, {
          keyPath: "id",
        });

        // Create indexes for efficient querying
        objectStore.createIndex("title", "title", { unique: false });
        objectStore.createIndex("isCompleted", "isCompleted", {
          unique: false,
        });
        objectStore.createIndex("createdAt", "createdAt", { unique: false });

        console.log("Database schema created successfully");
      };

      request.onblocked = () => {
        console.warn(
          "Database upgrade blocked. Please close other tabs with this app."
        );
        reject(new Error("Database upgrade blocked"));
      };
    });

    return this.initPromise;
  }

  // Helper method to ensure database is initialized
  async ensureInitialized() {
    if (!this.isInitialized || !this.db) {
      await this.init();
    }
    return this.db;
  }

  // CREATE - Add new todo
  async addTodo(title, description) {
    try {
      await this.ensureInitialized();

      if (!title.trim()) {
        throw new Error("Title is required");
      }

      return new Promise((resolve, reject) => {
        const transaction = this.db.transaction(
          [DB_CONFIG.storeName],
          "readwrite"
        );
        const objectStore = transaction.objectStore(DB_CONFIG.storeName);

        console.log("The Transaction data is ", transaction);
        console.log("The Onject Store  data is ", objectStore);

        const newTodo = createTodo(title, description);
        const request = objectStore.add(newTodo);

        transaction.oncomplete = () => {
          console.log("Todo added successfully");
          resolve(newTodo);
        };

        transaction.onerror = () => {
          console.error("Transaction failed:", transaction.error);
          reject(new Error(`Failed to add todo: ${transaction.error}`));
        };

        request.onerror = () => {
          console.error("Request failed:", request.error);
          reject(new Error(`Failed to add todo: ${request.error}`));
        };
      });
    } catch (error) {
      console.error("Error in addTodo:", error);
      throw error;
    }
  }

  // READ - Get all todos
  async getAllTodos() {
    try {
      await this.ensureInitialized();

      return new Promise((resolve, reject) => {
        const transaction = this.db.transaction(
          [DB_CONFIG.storeName],
          "readonly"
        );
        const objectStore = transaction.objectStore(DB_CONFIG.storeName);
        const request = objectStore.getAll();

        transaction.oncomplete = () => {
          // Sort by creation date (newest first)
          const todos = request.result.sort(
            (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
          );
          resolve(todos);
        };

        transaction.onerror = () => {
          console.error("Transaction failed:", transaction.error);
          reject(new Error(`Failed to fetch todos: ${transaction.error}`));
        };

        request.onerror = () => {
          console.error("Request failed:", request.error);
          reject(new Error(`Failed to fetch todos: ${request.error}`));
        };
      });
    } catch (error) {
      console.error("Error in getAllTodos:", error);
      throw error;
    }
  }

  // READ - Get single todo by ID
  async getTodoById(id) {
    try {
      await this.ensureInitialized();

      return new Promise((resolve, reject) => {
        const transaction = this.db.transaction(
          [DB_CONFIG.storeName],
          "readonly"
        );
        const objectStore = transaction.objectStore(DB_CONFIG.storeName);
        const request = objectStore.get(id);

        transaction.oncomplete = () => {
          resolve(request.result);
        };

        transaction.onerror = () => {
          reject(new Error(`Failed to fetch todo: ${transaction.error}`));
        };
      });
    } catch (error) {
      console.error("Error in getTodoById:", error);
      throw error;
    }
  }

  // UPDATE - Update existing todo
  async updateTodo(id, updates) {
    try {
      await this.ensureInitialized();

      // First get the existing todo
      const existingTodo = await this.getTodoById(id);
      if (!existingTodo) {
        throw new Error("Todo not found");
      }

      // Merge updates with existing data
      const updatedTodo = {
        ...existingTodo,
        ...updates,
        updatedAt: new Date().toISOString(),
      };

      return new Promise((resolve, reject) => {
        const transaction = this.db.transaction(
          [DB_CONFIG.storeName],
          "readwrite"
        );
        const objectStore = transaction.objectStore(DB_CONFIG.storeName);
        const request = objectStore.put(updatedTodo);

        transaction.oncomplete = () => {
          console.log("Todo updated successfully");
          resolve(updatedTodo);
        };

        transaction.onerror = () => {
          reject(new Error(`Failed to update todo: ${transaction.error}`));
        };
      });
    } catch (error) {
      console.error("Error in updateTodo:", error);
      throw error;
    }
  }

  // DELETE - Remove todo
  async deleteTodo(id) {
    try {
      await this.ensureInitialized();

      return new Promise((resolve, reject) => {
        const transaction = this.db.transaction(
          [DB_CONFIG.storeName],
          "readwrite"
        );
        const objectStore = transaction.objectStore(DB_CONFIG.storeName);
        const request = objectStore.delete(id);

        transaction.oncomplete = () => {
          console.log("Todo deleted successfully");
          resolve(id);
        };

        transaction.onerror = () => {
          reject(new Error(`Failed to delete todo: ${transaction.error}`));
        };
      });
    } catch (error) {
      console.error("Error in deleteTodo:", error);
      throw error;
    }
  }

  // TOGGLE - Toggle completion status
  async toggleTodoComplete(id) {
    try {
      const todo = await this.getTodoById(id);
      if (!todo) {
        throw new Error("Todo not found");
      }

      return await this.updateTodo(id, {
        isCompleted: !todo.isCompleted,
      });
    } catch (error) {
      console.error("Error in toggleTodoComplete:", error);
      throw error;
    }
  }
}

// Export singleton instance
export const todoService = new TodoService();
