# 💬 Real-Time Chat Application

A modern full-stack real-time chat application built using React, Node.js, Express, Socket.io, Tailwind CSS, and MySQL.

---

# 🚀 Features

✅ User Signup & Login  
✅ JWT Authentication  
✅ Real-Time Messaging  
✅ Online / Offline Status 🟢  
✅ Typing Indicator ✍️  
✅ Emoji Support 😀🔥  
✅ Image Sharing 📷  
✅ Modern Responsive UI  
✅ Socket.io Integration  
✅ Tailwind CSS Design  

---

# 🛠️ Tech Stack

## Frontend
- React.js
- React Router DOM
- Tailwind CSS
- Axios
- Socket.io Client

## Backend
- Node.js
- Express.js
- Socket.io
- Multer
- JWT

## Database (Local Development)
- MySQL

---

# 📂 Project Structure

```bash
chat-app/
│
├── backend/
│   ├── config/
│   ├── routes/
│   ├── uploads/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   └── package.json
│
└── README.md

⚙️ Installation
Clone Repository
git clone https://github.com/933Abhishek/real-time-chat-app.git

Backend Setup
cd backend
npm install
npm run dev

Backend runs on:

http://localhost:5000

Frontend Setup
cd frontend
npm install
npm run dev

Frontend runs on:

http://localhost:5173

🗄️ MySQL Setup (For Local Development)

Create database:

CREATE DATABASE chat_app;

Create users table:

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  email VARCHAR(255),
  password VARCHAR(255)
);

🌐 Deployment Note

This project uses MySQL for local development.

For free deployment/demo purposes:

Authentication database can be skipped
Real-time chat features still work using Socket.io

This allows easy deployment on free hosting platforms like:

Render
Vercel

without requiring a paid cloud MySQL service.

🔥 Future Improvements
Personal Chats
Chat History
Last Seen
Voice Messages
Video Calling
Group Chats
File Sharing

👨‍💻 Author
Abhishek Prasad
