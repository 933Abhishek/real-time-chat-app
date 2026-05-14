import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

function Chat() {

  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const [users, setUsers] = useState([]);

  const [onlineUsers, setOnlineUsers] =
    useState([]);

  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([]);

  const [typingUser, setTypingUser] =
    useState("");

  const [image, setImage] = useState(null);

  useEffect(() => {

    fetchUsers();

    // online user
    socket.emit("user_online", user.name);

    // online users
    socket.on("online_users", (data) => {

      setOnlineUsers(data);

    });

    // remove duplicate listener
    socket.off("receive_message");

    // receive msg
    socket.on("receive_message", (data) => {

      setMessages((prev) => [...prev, data]);

    });

    // typing
    socket.on("show_typing", (name) => {

      setTypingUser(`${name} is typing...`);

      setTimeout(() => {

        setTypingUser("");

      }, 2000);

    });

  }, []);

  // fetch users
  const fetchUsers = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/auth/users"
      );

      setUsers(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  // send message
  const sendMessage = async () => {

    if (message.trim() === "" && !image)
      return;

    let imageUrl = "";

    // upload image
    if (image) {

      const formData = new FormData();

      formData.append("image", image);

      const uploadRes = await axios.post(
        "http://localhost:5000/upload",
        formData
      );

      imageUrl = uploadRes.data.imageUrl;

    }

    const messageData = {
      user: user.name,
      message,
      image: imageUrl,
    };

    socket.emit(
      "send_message",
      messageData
    );

    setMessage("");

    setImage(null);

  };

  // typing
  const handleTyping = (e) => {

    setMessage(e.target.value);

    socket.emit(
      "typing",
      user.name
    );

  };

  // logout
  const handleLogout = () => {

    localStorage.removeItem("token");

    localStorage.removeItem("user");

    navigate("/");

  };

  return (
    <div className="flex h-screen bg-gray-950 text-white">

      {/* Sidebar */}
      <div className="w-[300px] bg-gray-900 p-5">

        <div className="flex items-center justify-between mb-6">

          <h1 className="text-3xl font-bold">
            Chats
          </h1>

          <button
            onClick={handleLogout}
            className="bg-red-500 px-3 py-2 rounded"
          >
            Logout
          </button>

        </div>

        {/* Logged User */}
        <div className="bg-green-600 p-3 rounded-lg mb-4">
          {user?.name}
        </div>

        {/* Users */}
        <div className="space-y-2">

          {
            users.map((u) => {

              const isOnline =
                onlineUsers.find(
                  (o) =>
                    o.username === u.name
                );

              return (

                <div
                  key={u.id}
                  className="bg-gray-800 p-3 rounded-lg flex justify-between items-center"
                >

                  <span>{u.name}</span>

                  {
                    isOnline && (
                      <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                    )
                  }

                </div>

              );

            })
          }

        </div>

      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">

        {/* Top */}
        <div className="bg-gray-900 p-4 border-b border-gray-700">

          <h2 className="text-xl font-semibold">
            Real-time Chat
          </h2>

          {/* Typing */}
          <p className="text-green-400 text-sm mt-1">
            {typingUser}
          </p>

        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5">

          {
            messages.map((msg, index) => (

              <div
                key={index}
                className={`mb-4 flex ${
                  msg.user === user.name
                    ? "justify-end"
                    : "justify-start"
                }`}
              >

                <div
                  className={`px-4 py-2 rounded-lg max-w-xs ${
                    msg.user === user.name
                      ? "bg-green-500"
                      : "bg-gray-700"
                  }`}
                >

                  <p className="text-sm font-bold mb-1">
                    {msg.user}
                  </p>

                  {/* text */}
                  <p>{msg.message}</p>

                  {/* image */}
                  {
                    msg.image && (
                      <img
                        src={msg.image}
                        alt=""
                        className="mt-2 rounded-lg max-w-[200px]"
                      />
                    )
                  }

                </div>

              </div>

            ))
          }

        </div>

        {/* Bottom */}
        <div className="bg-gray-900 p-4 flex gap-3">

          {/* input */}
          <input
            type="text"
            placeholder="Type message..."
            value={message}
            onChange={handleTyping}
            className="flex-1 bg-gray-800 p-3 rounded-lg outline-none"
          />

          {/* emoji */}
          <button
            onClick={() =>
              setMessage(message + "😀")
            }
            className="bg-yellow-500 px-4 rounded-lg"
          >
            😀
          </button>

          <button
            onClick={() =>
              setMessage(message + "🔥")
            }
            className="bg-orange-500 px-4 rounded-lg"
          >
            🔥
          </button>

          {/* image */}
          <label className="bg-blue-500 px-4 rounded-lg flex items-center cursor-pointer">

            📷

            <input
              type="file"
              hidden
              onChange={(e) =>
                setImage(
                  e.target.files[0]
                )
              }
            />

          </label>

          {/* send */}
          <button
            onClick={sendMessage}
            className="bg-green-500 px-6 rounded-lg"
          >
            Send
          </button>

        </div>

      </div>

    </div>
  );
}

export default Chat;