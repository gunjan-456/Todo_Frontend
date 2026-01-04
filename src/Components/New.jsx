import React, { useState } from "react";
import Navbar from "./Navbar";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addTask } from "../Utils/UserSlice";

const New = () => {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const nav = useNavigate();
  const dispatch = useDispatch();

  function handleAdd() {
    async function at() {
      if (!title.length || !desc.length) {
        return;
      }
      const res = await axios.post(
        `${import.meta.env.VITE_DOMAIN}/todos`,
        { title, desc, isCompleted: false },
        { withCredentials: true }
      );

      dispatch(addTask(res.data.data));
      if (res.status == 200) {
        nav("/");
      }
    }
    at();
  }

  return (
    <div
      className="min-h-screen
      bg-[radial-gradient(circle_at_top_left,_#7f5af0,_#2cb67d,_#0f172a)]"
    >
      <Navbar />

      <div className="max-w-lg mx-auto mt-16 px-4">
        <div
          className="bg-white/80 backdrop-blur-xl
          border border-white/30
          rounded-3xl shadow-2xl p-8"
        >
          <h2
            className="text-3xl font-bold mb-6 text-center
            bg-gradient-to-r from-purple-600 to-cyan-500
            bg-clip-text text-transparent"
          >
            Add New Todo ✨
          </h2>

          {/* Title */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title
            </label>
            <input
              type="text"
              placeholder="Enter todo title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 rounded-xl
              border border-gray-300
              focus:border-purple-500
              focus:ring-2 focus:ring-purple-400
              outline-none transition"
            />
          </div>

          {/* Description */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              placeholder="Enter todo description"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              rows="4"
              className="w-full px-4 py-3 rounded-xl
              border border-gray-300
              focus:border-cyan-500
              focus:ring-2 focus:ring-cyan-400
              outline-none transition resize-none"
            />
          </div>

          {/* Button */}
          <button
            onClick={handleAdd}
            className="w-full py-3 rounded-xl font-semibold text-white
            bg-gradient-to-r from-purple-600 to-indigo-600
            shadow-lg hover:shadow-xl
            hover:scale-[1.02]
            active:scale-[0.97]
            transition-all"
          >
            Add Todo 🚀
          </button>
        </div>
      </div>
    </div>
  );
};

export default New;
