import React, { useState } from "react";

const BookCard = ({ title, available, img }) => {
  const [liked, setLiked] = useState(false);

  return (
    <div
      className={`border-2 rounded-xl p-4 flex flex-col items-center
        ${available ? "border-green-500" : "border-red-500"}`}
    >
      {/* Book Image */}
      <img
        src={img}
        alt={title}
        className="w-32 h-40 object-cover rounded-md mb-3 shadow"
      />

      {/* Book Title */}
      <h2 className="text-xl font-semibold">{title}</h2>

      {/* Availability */}
      <p className="mt-1">
        Status:{" "}
        <span
          className={available ? "text-green-600" : "text-red-600"}
        >
          {available ? "Available" : "Not Available"}
        </span>
      </p>

      {/* Like Button */}
      <button
        onClick={() => setLiked(!liked)}
        className="mt-3 px-4 py-1 rounded-lg bg-gray-200 hover:bg-gray-300"
      >
        {liked ? "❤️ Liked" : "🤍 Like"}
      </button>
    </div>
  );
};

export default BookCard;