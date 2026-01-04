import React, { useState } from "react";
import Navbar from "./Navbar";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { editTask } from "../Utils/UserSlice";

const Edit = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const userData = useSelector((store) => store.user);

  const itemToBeEdited = userData?.todos?.find(
    (item) => item._id === id
  );

  if (!itemToBeEdited) {
    return (
      <div
        className="min-h-screen flex items-center justify-center
        bg-[radial-gradient(circle_at_top_left,_#7f5af0,_#2cb67d,_#0f172a)]"
      >
        <p className="text-lg text-gray-300">Loading task...</p>
      </div>
    );
  }

  const [title, setTitle] = useState(itemToBeEdited.title);
  const [desc, setDesc] = useState(itemToBeEdited.desc);
  const [isCompleted, setIsCompleted] = useState(itemToBeEdited.isCompleted);
  const [loading, setLoading] = useState(false);

  const handleEdit = async () => {
    setLoading(true);
    try {
      const res = await axios.patch(
        `${import.meta.env.VITE_DOMAIN}/todos/${id}`,
        { title, desc, isCompleted },
        { withCredentials: true }
      );

      dispatch(editTask(res.data.data));
      navigate("/");
    } catch {
      try {
        const res = await axios.put(
          `${import.meta.env.VITE_DOMAIN}/todos/${id}`,
          { title, desc, isCompleted },
          { withCredentials: true }
        );

        dispatch(editTask(res.data.data));
        navigate("/");
      } catch {
        alert("Update failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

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
            Edit Todo ✏️
          </h2>

          {/* Title */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title
            </label>
            <input
              type="text"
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

          {/* Checkbox */}
          <div className="mb-6 flex items-center gap-3">
            <input
              type="checkbox"
              checked={isCompleted}
              onChange={(e) => setIsCompleted(e.target.checked)}
              className="w-5 h-5 accent-purple-600"
            />
            <span className="text-gray-700 font-medium">
              Mark as completed
            </span>
          </div>

          {/* Button */}
          <button
            disabled={loading}
            onClick={handleEdit}
            className="w-full py-3 rounded-xl font-semibold text-white
            bg-gradient-to-r from-purple-600 to-indigo-600
            shadow-lg hover:shadow-xl
            hover:scale-[1.02]
            active:scale-[0.97]
            transition-all disabled:opacity-60"
          >
            {loading ? "Updating..." : "Update Todo 🚀"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Edit;
