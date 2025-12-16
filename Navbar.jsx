import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const role = localStorage.getItem("role"); // check if admin or user

  return (
    <nav className="bg-blue-600 text-white px-6 py-4 shadow-md flex justify-between items-center">
      <h1 className="text-xl font-bold tracking-wide">📚 Bookstore App</h1>

      <div className="space-x-6 text-lg">
        <Link to="/home" className="hover:text-yellow-300">Home|</Link>
        <Link to="/books" className="hover:text-yellow-300">Books|</Link>
        <Link to="/rental" className="hover:text-yellow-300">Rent|</Link>
        <Link to="/profile" className="hover:text-yellow-300">Profile|</Link>
        <Link to="/admindashboard" className="hover:text-amber-600">Admindashboard</Link>

        {/* Only Admin can see this */}
        {role === "admin" && (
          <Link to="/admin" className="hover:text-yellow-300">Admin</Link>
        )}

        <Link to="/logout" className="hover:text-yellow-300">Logout</Link>
      </div>
    </nav>
  );
};

export default Navbar;


	