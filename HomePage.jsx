import React from "react";
import Navbar from "../components/Navbar";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-900 via-purple-800 to-pink-700">
      <Navbar />
      <div className="flex flex-col items-center justify-center text-center py-20 px-4">
        <h1 className="text-6xl md:text-7xl font-extrabold text-white drop-shadow-lg">
          Discover Your Next Favorite Book
        </h1>
        <p className="mt-6 text-xl md:text-3xl text-gray-200 font-medium max-w-2xl drop-shadow-md">
          Explore, rent, and enjoy a wide variety of books from all genres at your fingertips.
        </p>

      </div>

      <div className="bg-white rounded-t-3xl mt-20 p-10 shadow-inner">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Why Rent From Us?
        </h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="p-6 bg-gray-100 rounded-lg shadow hover:shadow-lg transition duration-300">
            <h3 className="text-xl font-semibold mb-2">Massive Collection</h3>
            <p>Thousands of books across genres ready for you to read and enjoy.</p>
          </div>
          <div className="p-6 bg-gray-100 rounded-lg shadow hover:shadow-lg transition duration-300">
            <h3 className="text-xl font-semibold mb-2">Quick & Easy Rental</h3>
            <p>Rent your favorite books in just a few clicks without any hassle.</p>
          </div>
          <div className="p-6 bg-gray-100 rounded-lg shadow hover:shadow-lg transition duration-300">
            <h3 className="text-xl font-semibold mb-2">User-Friendly Interface</h3>
            <p>Navigate, search, and manage your books effortlessly with our platform.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
