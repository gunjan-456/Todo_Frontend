import React, { useState } from "react";
import axios from "axios"
import toast from 'react-hot-toast';
import { useDispatch } from "react-redux"
import { addUserData } from "../Utils/UserSlice";
import { useNavigate } from "react-router-dom"

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch()
  const nav = useNavigate()

  const LoginBtnHandler = () => {
    async function loginUser() {
      try {
        const res = await axios.post(
          `${import.meta.env.VITE_DOMAIN}/user/login`,
          { username, password },
          { withCredentials: true }
        )

        dispatch(addUserData(res.data.data))
        nav("/")
      } catch (error) {
        toast.error("Invalid Credentials")
      }
    }
    loginUser()
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4
      bg-[radial-gradient(circle_at_top_left,_#7f5af0,_#2cb67d,_#0f172a)]">

      <div className="w-full max-w-md 
        bg-white/70 backdrop-blur-2xl 
        p-8 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.25)] 
        border border-white/30">

        <h2 className="text-3xl font-extrabold text-center 
          bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-500 
          bg-clip-text text-transparent mb-8">
          Welcome Back ✨
        </h2>

        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Username
          </label>
          <input
            type="text"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-3 rounded-xl 
            border border-gray-300 
            focus:border-purple-500 
            focus:ring-2 focus:ring-purple-400 
            outline-none transition"
          />
        </div>

        <div className="mb-7">
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Password
          </label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-xl 
            border border-gray-300 
            focus:border-pink-500 
            focus:ring-2 focus:ring-pink-400 
            outline-none transition"
          />
        </div>

        <button
          onClick={LoginBtnHandler}
          className="w-full py-3 rounded-xl font-semibold text-white
          bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-500
          shadow-lg hover:shadow-xl hover:scale-[1.03]
          active:scale-[0.97] transition-all"
        >
          Login
        </button>

        <p className="mt-6 text-center text-gray-600 text-sm">
          Don’t have an account?{" "}
          <button
            onClick={() => nav("/auth")}
            className="font-semibold 
            bg-gradient-to-r from-purple-600 to-pink-500 
            bg-clip-text text-transparent hover:underline"
          >
            Sign Up
          </button>
        </p>

      </div>
    </div>
  )
}

export default Login;
