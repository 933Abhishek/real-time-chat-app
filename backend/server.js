const express = require("express");
const cors = require("cors");
const http = require("http");
const multer = require("multer");
const path = require("path");

const { Server } = require("socket.io");

const db = require("./config/db");
const authRoutes = require("./routes/authRoutes");

const app = express();

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Server Running");
});

// image storage
const storage = multer.diskStorage({

  destination: (req, file, cb) => {

    cb(null, "uploads");

  },

  filename: (req, file, cb) => {

    cb(
      null,
      Date.now() + path.extname(file.originalname)
    );

  },

});

const upload = multer({ storage });

// static folder
app.use("/uploads", express.static("uploads"));


// upload api
app.post(
  "/upload",
  upload.single("image"),
  (req, res) => {

    res.json({
      imageUrl: `http://localhost:5000/uploads/${req.file.filename}`,
    });

  }
);

let onlineUsers = [];

// SOCKET.IO
io.on("connection", (socket) => {

  console.log("User Connected:", socket.id);

  // online user
  socket.on("user_online", (username) => {

    onlineUsers.push({
      id: socket.id,
      username,
    });

    io.emit("online_users", onlineUsers);

  });

  // send message
  socket.on("send_message", (data) => {

    io.emit("receive_message", data);

  });

  // typing
  socket.on("typing", (name) => {

    socket.broadcast.emit("show_typing", name);

  });

  // disconnect
  socket.on("disconnect", () => {

    onlineUsers = onlineUsers.filter(
      (u) => u.id !== socket.id
    );

    io.emit("online_users", onlineUsers);

    console.log("User Disconnected");

  });

});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});