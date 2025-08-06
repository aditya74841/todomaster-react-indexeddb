# 🚀 TodoMaster - React Todo App with IndexedDB

A beautiful, modern todo application built with React, featuring persistent storage using IndexedDB, dark/light mode toggle, and a responsive design with Tailwind CSS.

## ✨ Features

- ✅ **Full CRUD Operations** - Create, read, update, delete todos
- 💾 **Persistent Storage** - Data saved locally using IndexedDB
- 🔄 **Real-time Updates** - Instant UI updates without page refresh
- 📱 **Offline First** - Works completely without internet connection
- 🌙 **Dark/Light Mode** - Toggle between themes with system preference detection
- 📱 **Fully Responsive** - Optimized for desktop, tablet, and mobile
- 🍞 **Toast Notifications** - Real-time feedback using react-hot-toast
- ✨ **Smooth Animations** - Beautiful transitions and hover effects
- 🎨 **Modern UI** - Clean design with Tailwind CSS and glass morphism effects
- 📈 **Progress Tracking** - Visual progress bar and statistics

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS v3
- **Storage**: IndexedDB (Browser Database)
- **Notifications**: React Hot Toast
- **Icons**: Heroicons (SVG)
- **Build Tool**: Vite

## 🚀 Getting Started

### Installation

git clone https://github.com/aditya74841/todomaster-react-indexeddb.git
cd todomaster-react-indexeddb
npm install
npm run dev

Open http://localhost:5173

## 📁 Project Structure
src/
├── components/
│ ├── TodoForm.jsx
│ ├── TodoItem.jsx
│ └── TodoList.jsx
├── hooks/
│ └── useTodos.js
├── services/
│ └── todoService.js
├── utils/
│ └── constants.js
├── App.jsx
├── App.css
└── main.jsx



## 🎮 How to Use

1. **Add Todo**: Enter title → Optional description → Click "Add Task"
2. **Complete**: Click checkbox to mark complete
3. **Edit**: Click "Edit Task" button
4. **Delete**: Click "Delete" button
5. **Theme**: Click sun/moon icon to toggle dark/light mode

## 💾 Data Storage

- Uses IndexedDB for persistent local storage
- Works completely offline
- Data never leaves your device
- Supports large amounts of data

## 🚢 Deployment

- npm run build

Deploy `dist` folder to:
- Netlify
- Vercel  
- GitHub Pages
- Any static hosting

## 🤝 Contributing

1. Fork the project
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📝 License

MIT License - see LICENSE file for details.

## 🙏 Acknowledgments

- React - UI Framework
- Tailwind CSS - Styling
- React Hot Toast - Notifications
- IndexedDB - Browser Database
- Heroicons - Icons

⭐ **Star this repo if it helped you!**

