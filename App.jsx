import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import Signup from "./pages/Signup";     // 
import HomePage from "./pages/HomePage";
import BookListPage from "./pages/BookListPage";
import BookInfoPage from "./pages/BookInfoPage";
import ProfilePage from "./pages/ProfilePage";
import RentalPage from "./pages/RentalPage";
import LogoutPage from "./pages/LogoutPage.jsx";
import AdminPage from "./pages/AdminPage";
import EditProfilePage from "./pages/EditProfilePage";
import AdminDashboard from "./pages/AdminDashboard";


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/signup" element={<Signup />} />   {/* 👈 ADD THIS */}
        <Route path="/home" element={<HomePage />} />
        <Route path="/books" element={<BookListPage />} />
        <Route path="/book/:id" element={<BookInfoPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/edit-profile" element={<EditProfilePage />} />
        <Route path="/rental" element={<RentalPage />} />
        <Route path="/logout" element={<LogoutPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/admindashboard" element={<AdminDashboard />} />

      </Routes>
    </BrowserRouter>
  );
};

export default App;