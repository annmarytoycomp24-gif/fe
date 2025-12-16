import React from "react";
import Navbar from "../components/Navbar";
import BookCard from "../components/BookCard";
import { useNavigate } from "react-router-dom";

const BookListPage = () => {
  const navigate = useNavigate();
   const books = [
    {
      id: 1,
      title: "Harry potter",
      available: true,
      img: "src/image/hp.jpeg",
    },
    {
      id: 2,
      title: "Othello",
      available: false,
      img: "src/image/ot.jpeg",
    },
    {
      id: 3,
      title: "Hamlet",
      available: true,
      img: "src/image/ham.jpg",
    },
    {
      id: 4,
      title: "Pekaboo",
      available: false,
      img: "src/image/pe.jpeg",
    },
    {
      id: 5,
      title: "Gensis",
      available: true,
      img: "src/image/ge.jpg",
    },
    {
      id: 6,
      title: "Alice in Wonderland",
      available: true,
      img: "src/image/aiw.jpg",
    },
    {
      id: 7,
      title: "The Jungle Book",
      available: false,
      img: "src/image/tjb.jpeg",
    },
    {
      id: 8,
      title: "Cinderella",
      available: true,
      img: "src/image/cin.jpg",
    },
    {
      id: 9,
      title: "Snow White",
      available: true,
      img: "src/image/sno.jpeg",
    },
    {
      id: 10,
      title: "Peter Pan",
      available: false,
      img: "src/image/pp.jpg",
    },
    {
      id: 11,
      title: "Beauty and the Beast",
      available: true,
      img: "src/image/be.jpeg",
    },
    {
      id: 12,
      title: "The Little Mermaid",
      available: false,
      img: "src/image/mm.jpeg",
    },
    {
      id: 13,
      title: "Aladdin",
      available: true,
      img: "src/image/ala.jpg",
    },
    {
      id: 14,
      title: "Tangled",
      available: true,
      img: "src/image/ta.jpg",
    },
    {
      id: 15,
      title: "Frozen",
      available: false,
      img: "src/image/frozen.jpeg",
    },
    {
      id: 16,
      title: "Moana",
      available: true,
      img: "src/image/moana.jpg",
    },
    {
      id: 17,
      title: "Pinocchio",
      available: true,
      img: "src/image/pinn.webp",
    },
    {
      id: 18,
      title: "Lion King",
      available: false,
      img: "src/image/lk.jpg",
    },
  
  {
    id: 19,
    title: "Mulan",
    available: false,
    img: "src/image/mulan.jpeg",
  },

{
  id: 20,
  title: "Spider Man",
  available: false,
  img: "src/image/spi.jpeg",
},


  ];
  
  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />
  
      <h1 className="text-3xl font-bold text-center mt-6 mb-4 text-blue-700">
        📚 Book List
      </h1>
  
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8">
        {books.map((book) => (
          <div
            className="bg-white shadow-lg rounded-xl p-4 cursor-pointer hover:scale-105 transition"
            key={book.id}
            onClick={() => navigate(`/book/${book.id}`)}
          >
            <BookCard
              title={book.title}
              available={book.available}
              img={book.img}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

  

export default BookListPage;