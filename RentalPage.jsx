import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

// Import book images
import hp from "../image/hp.jpeg";
import ot from "../image/ot.jpeg";
import ham from "../image/ham.jpg";
import pe from "../image/pe.jpeg";
import ge from "../image/ge.jpg";
import aiw from "../image/aiw.jpg";
import tjb from "../image/tjb.jpeg";
import cin from "../image/cin.jpg";
import sno from "../image/sno.jpeg";
import pp from "../image/pp.jpg";
import be from "../image/be.jpeg";
import mm from "../image/mm.jpeg";
import ala from "../image/ala.jpg";
import ta from "../image/ta.jpg";
import frozen from "../image/frozen.jpeg";
import moana from "../image/moana.jpg";
import pinn from "../image/pinn.webp";
import lk from "../image/lk.jpg";
import mulan from "../image/mulan.jpeg";
import spi from "../image/spi.jpeg";

const imageMap = {
  1: hp, 2: ot, 3: ham, 4: pe, 5: ge,
  6: aiw, 7: tjb, 8: cin, 9: sno, 10: pp,
  11: be, 12: mm, 13: ala, 14: ta, 15: frozen,
  16: moana, 17: pinn, 18: lk, 19: mulan, 20: spi,
};

// Initial book list
const initialBooks = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  title: `Book ${i + 1}`,
  available: true,
}));

const RentalPage = () => {
  const [bookList, setBookList] = useState(initialBooks);

  const handleRent = (id) => {
    setBookList((prevBooks) =>
      prevBooks.map((book) =>
        book.id === id ? { ...book, available: false } : book
      )
    );
  };

  return (
    <div className="bg-gray-100 min-h-screen pb-20">
      <Navbar />

      <div className="max-w-5xl mx-auto p-6">
        <h2 className="text-3xl font-bold text-blue-700 mb-6">Rent a Book</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {bookList.map((book) => (
            <div key={book.id} className="bg-white p-3 rounded-xl shadow-lg">
              <img
                src={imageMap[book.id]}
                alt={book.title}
                className="w-full h-44 object-cover rounded-lg"
              />
              
              <h3 className="mt-3 font-semibold text-lg">{book.title}</h3>

              {book.available ? (
                <button
                  onClick={() => handleRent(book.id)}
                  className="block mt-2 w-full text-center bg-blue-600 text-white py-1 rounded-lg hover:bg-blue-700"
                >
                  Rent
                </button>
              ) : (
                <span className="block mt-2 w-full text-center bg-gray-400 text-white py-1 rounded-lg cursor-not-allowed">
                  Rented
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RentalPage;