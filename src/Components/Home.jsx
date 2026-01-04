import React from "react";
import Navbar from "./Navbar";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { delTask } from "../Utils/UserSlice";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const dispatch = useDispatch();
  const nav = useNavigate();

  const userData = useSelector((store) => store.user);

  function handleDelete(id) {
    async function del() {
      const res = await axios.delete(
        `${import.meta.env.VITE_DOMAIN}/todos/${id}`,
        { withCredentials: true }
      );
      if (res.status == 200) {
        dispatch(delTask(id));
      }
    }
    del();
  }

  return (
    <div
      className="min-h-screen pb-10
      bg-[radial-gradient(circle_at_top_left,_#7f5af0,_#2cb67d,_#0f172a)]"
    >
      <Navbar />

      <div className="max-w-5xl mx-auto px-4">
        {userData.todos.map((item) => (
          <div
            key={item._id}
            className={`mt-6 
            bg-white/75 backdrop-blur-xl 
            border border-white/30 
            rounded-3xl shadow-xl 
            p-6 transition-all hover:shadow-2xl
            ${item.isCompleted ? "opacity-70" : ""}`}
          >
            {/* Title */}
            <h2
              className={`text-xl font-bold mb-2
              ${
                item.isCompleted
                  ? "line-through text-gray-500"
                  : "bg-gradient-to-r from-purple-600 to-cyan-500 bg-clip-text text-transparent"
              }`}
            >
              {item.title}
            </h2>

            {/* Description */}
            <p
              className={`mb-4 text-gray-700 ${
                item.isCompleted ? "line-through" : ""
              }`}
            >
              {item.desc}
            </p>

            {/* Meta info */}
            <div className="flex flex-wrap gap-4 text-xs sm:text-sm text-gray-600 mb-3">
              <span>
                <strong>Date:</strong> {item.date}
              </span>
              <span>
                <strong>Updated:</strong> {item.updatedOn}
              </span>
              <span>
                <strong>ID:</strong> {item._id}
              </span>
              <span>
                <strong>Status:</strong>{" "}
                <span
                  className={`font-semibold ${
                    item.isCompleted ? "text-green-600" : "text-red-500"
                  }`}
                >
                  {item.isCompleted ? "Completed" : "Incomplete"}
                </span>
              </span>
            </div>

            <div className="text-xs text-gray-500 mb-4">
              Author ID: {item.author}
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => nav("/edit/" + item._id)}
                className="px-4 py-2 rounded-xl text-sm font-semibold text-white
                bg-gradient-to-r from-purple-600 to-indigo-600
                hover:shadow-lg hover:scale-[1.03]
                active:scale-[0.97] transition-all"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(item._id)}
                className="px-4 py-2 rounded-xl text-sm font-semibold text-white
                bg-gradient-to-r from-pink-500 to-red-500
                hover:shadow-lg hover:scale-[1.03]
                active:scale-[0.97] transition-all"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
