import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Signup() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSignup = async () => {
    try {

      const res = await axios.post(
        "http://localhost:5000/api/auth/signup",
        formData
      );

      alert(res.data.message);

      navigate("/");

    } catch (error) {
      console.log(error);
      alert("Signup Failed");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-black">

      <div className="bg-gray-900 p-8 rounded-xl w-96">

        <h1 className="text-3xl text-white font-bold mb-6 text-center">
          Signup
        </h1>

        <input
          type="text"
          name="name"
          placeholder="Name"
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded bg-gray-700 text-white outline-none"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded bg-gray-700 text-white outline-none"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded bg-gray-700 text-white outline-none"
        />

        <button
          onClick={handleSignup}
          className="w-full bg-blue-500 p-3 rounded font-bold"
        >
          Signup
        </button>

      </div>

    </div>
  );
}

export default Signup;