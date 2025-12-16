import React from "react";
import Navbar from "../components/Navbar";

const AdminPage = () => {
  const role = localStorage.getItem("role");

  if (role !== "admin") {
    return (
      <div className="flex items-center justify-center h-screen text-3xl">
        ❌ Access Denied – Admins Only
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <div className="p-8">
        <h1 className="text-4xl font-bold text-blue-700">Admin Dashboard</h1>
        <p className="mt-4 text-lg">Manage books, users, rentals…</p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-white p-6 shadow-xl rounded-xl">
            <h2 className="text-xl font-bold">📚 Manage Books</h2>
            <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg">
              Add New Book
            </button>
          </div>

          <div className="bg-white p-6 shadow-xl rounded-xl">
            <h2 className="text-xl font-bold">👥 Manage Users</h2>
            <button className="mt-3 bg-green-600 text-white px-4 py-2 rounded-lg">
              View Users
            </button>
          </div>

          <div className="bg-white p-6 shadow-xl rounded-xl">
            <h2 className="text-xl font-bold">📦 Rentals</h2>
            <button className="mt-3 bg-yellow-600 text-white px-4 py-2 rounded-lg">
              View Rentals
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AdminPage;


	