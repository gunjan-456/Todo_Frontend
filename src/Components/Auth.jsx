import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

function getMaxDOBFor18YearsOld() {
  const today = new Date();
  today.setFullYear(today.getFullYear() - 18);
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const Auth = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState("");
  const [number, setNumber] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const nav = useNavigate();

  const signupBtnHandler = () => {
    async function registerUser() {
      try {
        const res = await axios.post(
          `${import.meta.env.VITE_DOMAIN}/user/signup`,
          { firstName, lastName, username, password, email, gender, number, dateOfBirth }
        );
        if (res.status === 201) {
          toast.success(res.data.msg);
          nav("/login");
        }
      } catch (error) {
        toast.error(error?.response?.data?.error || "Signup failed");
      }
    }
    registerUser();
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center
      bg-[radial-gradient(circle_at_top_left,_#7f5af0,_#2cb67d,_#0f172a)] p-6"
    >
      <div className="w-full max-w-3xl px-4">
        <div
          className="bg-white/80 backdrop-blur-xl border border-white/30
          rounded-3xl shadow-2xl p-8"
        >
          {/* Heading */}
          <h2
            className="text-3xl font-bold text-center mb-8
            bg-gradient-to-r from-purple-600 to-cyan-500
            bg-clip-text text-transparent"
          >
            Sign Up ✨
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {/* First Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                First Name
              </label>
              <input
                type="text"
                placeholder="Enter first name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300
                  focus:border-purple-500 focus:ring-2 focus:ring-purple-400
                  outline-none transition"
              />
            </div>

            {/* Last Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Last Name
              </label>
              <input
                type="text"
                placeholder="Enter last name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300
                  focus:border-purple-500 focus:ring-2 focus:ring-purple-400
                  outline-none transition"
              />
            </div>

            {/* Username */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Username
              </label>
              <input
                type="text"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300
                  focus:border-purple-500 focus:ring-2 focus:ring-purple-400
                  outline-none transition"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                placeholder="********"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300
                  focus:border-purple-500 focus:ring-2 focus:ring-purple-400
                  outline-none transition"
              />
            </div>

            {/* Email */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email ID
              </label>
              <input
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300
                  focus:border-cyan-500 focus:ring-2 focus:ring-cyan-400
                  outline-none transition"
              />
            </div>

            {/* Gender */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Gender
              </label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300
                  focus:border-purple-500 focus:ring-2 focus:ring-purple-400
                  outline-none transition"
              >
                <option value="">Select</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="others">Others</option>
              </select>
            </div>

            {/* Number */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone Number
              </label>
              <input
                type="number"
                placeholder="Enter number"
                value={number}
                onChange={(e) => setNumber(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300
                  focus:border-purple-500 focus:ring-2 focus:ring-purple-400
                  outline-none transition"
              />
            </div>

            {/* Date of Birth */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date of Birth
              </label>
              <input
                type="date"
                max={getMaxDOBFor18YearsOld()}
                value={dateOfBirth}
                onChange={(e) => setDateOfBirth(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300
                  focus:border-cyan-500 focus:ring-2 focus:ring-cyan-400
                  outline-none transition"
              />
            </div>

            {/* Signup Button */}
            <div className="md:col-span-2">
              <button
                onClick={signupBtnHandler}
                className="w-full py-3 rounded-xl font-semibold text-white
                  bg-gradient-to-r from-purple-600 to-indigo-600
                  shadow-lg hover:shadow-xl
                  hover:scale-[1.02] active:scale-[0.97]
                  transition-all"
              >
                Sign Up 🚀
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
