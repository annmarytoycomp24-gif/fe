import React, { useState } from "react";
import Navbar from "../components/Navbar";

const ProfilePage = () => {
  // Sample initial data (you can fetch this from backend)
  const initialData = {
    name: "Ann mary",
    email: "ann@gmail.com",
    phone: "1234567812",
    address: "aefth",
    dob: "23/09/2005",
    role: "student",
  };

  const [profile, setProfile] = useState(initialData);
  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    setIsEditing(false);
    // Here you can send profile data to backend to update in DB
    console.log("Updated Profile:", profile);
  };

  return (
    <div className="bg-gray-100 min-h-screen pb-20">
      <Navbar />
      <div className="max-w-3xl mx-auto p-6">
        <h2 className="text-3xl font-bold text-blue-700 mb-6">My Profile</h2>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          {[
            { label: "Name", name: "name" },
            { label: "Email", name: "email" },
            { label: "Phone", name: "phone" },
            { label: "Address", name: "address" },
            { label: "Date of Birth", name: "dob" },
            { label: "Role", name: "role" },
          ].map((field) => (
            <div className="mb-3" key={field.name}>
              <strong>{field.label}:</strong>{" "}
              {isEditing ? (
                <input
                  type="text"
                  name={field.name}
                  value={profile[field.name]}
                  onChange={handleChange}
                  className="border rounded px-2 py-1 w-full mt-1"
                />
              ) : (
                profile[field.name]
              )}
            </div>
          ))}

          {isEditing ? (
            <button
              onClick={handleSave}
              className="mt-4 bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700"
            >
              Save
            </button>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="mt-4 bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700"
            >
              Edit Profile
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;