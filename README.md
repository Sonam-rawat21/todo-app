# Full Stack Todo Application

## 📌 Overview

This project is a Full Stack Todo Application that allows users to manage their daily tasks efficiently. It includes user authentication, task management features, and persistent data storage using MongoDB.

---

## 🚀 Features

* User Registration and Login (JWT Authentication)
* Create new tasks
* View all tasks (user-specific)
* Mark tasks as complete or undo
* Delete tasks
* Search tasks in real-time
* Persistent storage using MongoDB

---

## 🛠️ Tech Stack

### Frontend

* HTML
* CSS
* JavaScript (Fetch API)

### Backend

* Node.js
* Express.js

### Database

* MongoDB

### Authentication

* JSON Web Token (JWT)

---

## 🔗 API Endpoints

### Authentication Routes

* POST /auth/register → Register a new user
* POST /auth/login → Login user

### Task Routes (Protected)

* GET /tasks → Get all user tasks
* POST /tasks → Create a new task
* PUT /tasks/:id → Toggle task completion
* DELETE /tasks/:id → Delete a task

---

## ⚙️ Setup Instructions

### Backend Setup

1. Open terminal

2. Navigate to backend folder:
   cd backend

3. Install dependencies:
   npm install

4. Start server:
   node server.js

---

### Frontend Setup

1. Open the frontend folder
2. Run `index.html` using Live Server

---

## 📂 Project Structure

todo-project/
├── backend/
├── frontend/
└── README.md

---

## ⚠️ Notes

* Ensure MongoDB is running locally before starting the backend.
* Update the MONGO_URI in the `.env` file if needed.

---

## 🔮 Future Improvements

* Task editing functionality
* Improved UI/UX design
* Deployment on cloud platforms

---

## 👨‍💻 Author

Developed by Sonam as part of a Full Stack Development project.
