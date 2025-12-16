import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    const saved = JSON.parse(localStorage.getItem("signupData"));

    if (!saved) {
      alert("No user found. Please signup first!");
      return;
    }

    if (data.email === saved.email && data.password === saved.password) {
      // 👉 ADD THIS LINE
      localStorage.setItem("role", "user");
      navigate("/home");
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md"
      >
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">
          Login
        </h2>

        <input
          type="email"
          {...register("email")}
          placeholder="Enter email"
          className="w-full p-2 mb-4 border rounded-md"
          required
        />

        <input
          type="password"
          {...register("password")}
          placeholder="Enter password"
          className="w-full p-2 mb-4 border rounded-md"
          required
        />

        <button
          type="submit"
          className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700"
        >
          Login
        </button>

        <p className="text-center mt-4 text-sm">
          New user?{" "}
          <span
            className="text-green-600 cursor-pointer"
            onClick={() => navigate("/signup")}
          >
            Signup
          </span>
        </p>
      </form>
    </div>
  );
};

export default LoginPage;