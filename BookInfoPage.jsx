import React, { useState } from "react";
import { useParams } from "react-router-dom";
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

// ... import other images

  const imageMap = {
    1: hp,
    2: ot,
    3: ham,
    4: pe,
    5: ge,
    6: aiw,
    7: tjb,
    8: cin,
    9: sno,
    10: pp,
    11: be,
    12: mm,
    13: ala,
    14: ta,
    15: frozen,
    16: moana,
    17: pinn,
    18: lk,
    19: mulan,
    20: spi,

  
  // ... other mappings
};

// Detailed sample book data

    const books = [
        {
          id: 1,
          title: "Harry Potter and the Deathly Hallows",
          author: "J.K. Rowling",
          publisher: "Bloomsbury",
          genre: "Fantasy",
          year: 2007,
          pages: 607,
          language: "English",
          isbn: "978-0545010221",
          description: "Harry Potter's final adventure. Harry faces Voldemort in a battle that will decide the fate of the wizarding world.",
          available: true,
        },
        {
          id: 2,
          title: "Othello",
          author: "William Shakespeare",
          publisher: "Penguin",
          genre: "Drama",
          year: 1603,
          pages: 250,
          language: "English",
          isbn: "978-0141396507",
          description: "Othello, a Moorish general in the Venetian army, faces jealousy, betrayal, and tragedy.",
          available: false,
        },
        {
          id: 3,
          title: "Hamlet",
          author: "William Shakespeare",
          publisher: "Penguin",
          genre: "Tragedy",
          year: 1603,
          pages: 300,
          language: "English",
          isbn: "978-0141015866",
          description: "Prince Hamlet seeks revenge against his uncle Claudius who murdered his father.",
          available: true,
        },
        {
          id: 4,
          title: "Pekaboo",
          author: "Author Name",
          publisher: "Publisher Name",
          genre: "Children's",
          year: 2010,
          pages: 120,
          language: "English",
          isbn: "978-1234567890",
          description: "A playful children's book full of surprises and adventures.",
          available: false,
        },
        {
          id: 5,
          title: "Gensis",
          author: "Author Name",
          publisher: "Publisher Name",
          genre: "Science Fiction",
          year: 2015,
          pages: 320,
          language: "English",
          isbn: "978-1234567891",
          description: "A science fiction story exploring the origins of life in a distant universe.",
          available: true,
        },
        {
          id: 6,
          title: "Alice in Wonderland",
          author: "Lewis Carroll",
          publisher: "Macmillan",
          genre: "Fantasy",
          year: 1865,
          pages: 200,
          language: "English",
          isbn: "978-1503250215",
          description: "Alice falls down a rabbit hole into a magical world full of curious creatures.",
          available: true,
        },
        {
          id: 7,
          title: "The Jungle Book",
          author: "Rudyard Kipling",
          publisher: "Macmillan",
          genre: "Adventure",
          year: 1894,
          pages: 300,
          language: "English",
          isbn: "978-0141321280",
          description: "Stories of Mowgli, a boy raised by wolves in the jungles of India.",
          available: false,
        },
        {
          id: 8,
          title: "Cinderella",
          author: "Charles Perrault",
          publisher: "HarperCollins",
          genre: "Fairy Tale",
          year: 1697,
          pages: 100,
          language: "English",
          isbn: "978-0553211690",
          description: "Classic tale of a girl who overcomes adversity with a little magic.",
          available: true,
        },
        {
          id: 9,
          title: "Snow White",
          author: "Brothers Grimm",
          publisher: "Penguin",
          genre: "Fairy Tale",
          year: 1812,
          pages: 110,
          language: "English",
          isbn: "978-0141359220",
          description: "A princess faces jealousy and danger from her evil stepmother.",
          available: true,
        },
        {
          id: 10,
          title: "Peter Pan",
          author: "J.M. Barrie",
          publisher: "Hodder & Stoughton",
          genre: "Fantasy",
          year: 1911,
          pages: 250,
          language: "English",
          isbn: "978-0141321051",
          description: "The story of a boy who never grows up and his adventures in Neverland.",
          available: false,
        },
        // Books 11–20
        {
          id: 11,
          title: "Beauty and the Beast",
          author: "Jeanne-Marie Leprince de Beaumont",
          publisher: "HarperCollins",
          genre: "Fairy Tale",
          year: 1756,
          pages: 120,
          language: "English",
          isbn: "978-0486283926",
          description: "A young woman learns to love the Beast despite his appearance.",
          available: true,
        },
        {
          id: 12,
          title: "The Little Mermaid",
          author: "Hans Christian Andersen",
          publisher: "Penguin",
          genre: "Fairy Tale",
          year: 1837,
          pages: 120,
          language: "English",
          isbn: "978-0141322577",
          description: "A mermaid dreams of living on land and falls in love with a prince.",
          available: false,
        },
        {
          id: 13,
          title: "Aladdin",
          author: "Anonymous",
          publisher: "Penguin",
          genre: "Fairy Tale",
          year: 1700,
          pages: 150,
          language: "English",
          isbn: "978-0141322713",
          description: "A poor boy finds a magical lamp and a genie who grants him wishes.",
          available: true,
        },
        {
          id: 14,
          title: "Tangled",
          author: "Disney",
          publisher: "Disney Press",
          genre: "Fantasy",
          year: 2010,
          pages: 110,
          language: "English",
          isbn: "978-0736439292",
          description: "Rapunzel escapes her tower and discovers the world beyond.",
          available: true,
        },
        {
          id: 15,
          title: "Frozen",
          author: "Disney",
          publisher: "Disney Press",
          genre: "Fantasy",
          year: 2013,
          pages: 120,
          language: "English",
          isbn: "978-1423182243",
          description: "A magical story of two sisters and their journey to embrace their powers.",
          available: false,
        },
        {
          id: 16,
          title: "Moana",
          author: "Disney",
          publisher: "Disney Press",
          genre: "Fantasy",
          year: 2016,
          pages: 110,
          language: "English",
          isbn: "978-0736439292",
          description: "A young girl sets sail to save her island and discovers her true destiny.",
          available: true,
        },
        {
          id: 17,
          title: "Pinocchio",
          author: "Carlo Collodi",
          publisher: "HarperCollins",
          genre: "Children's",
          year: 1883,
          pages: 160,
          language: "English",
          isbn: "978-0141322577",
          description: "The story of a wooden puppet who wants to become a real boy.",
          available: true,
        },
        {
          id: 18,
          title: "Lion King",
          author: "Disney",
          publisher: "Disney Press",
          genre: "Adventure",
          year: 1994,
          pages: 130,
          language: "English",
          isbn: "978-0736439285",
          description: "A young lion prince learns responsibility and bravery.",
          available: false,
        },
        {
          id: 19,
          title: "Mulan",
          author: "Disney",
          publisher: "Disney Press",
          genre: "Adventure",
          year: 1998,
          pages: 130,
          language: "English",
          isbn: "978-0736439285",
          description: "A brave girl disguises herself as a soldier to save her country.",
          available: false,
        },
        {
          id: 20,
          title: "Spider Man",
          author: "Stan Lee",
          publisher: "Marvel",
          genre: "Superhero",
          year: 1962,
          pages: 180,
          language: "English",
          isbn: "978-0785165409",
          description: "The adventures of Peter Parker as Spider-Man protecting New York City.",
          available: false,
        },
      ]
      


const BookInfoPage = () => {
  const { id } = useParams();
  const book = books.find((b) => b.id === parseInt(id));
  const [available, setAvailable] = useState(book?.available);

  if (!book) return <p className="p-6">Book not found</p>;

  const handleRent = () => {
    setAvailable(false);
    // You can also update DB here to save rented status
  };

  return (
    <div className="bg-gray-100 min-h-screen pb-20">
      <Navbar />
      <div className="max-w-3xl mx-auto p-6">
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <img
            src={imageMap[book.id]}
            alt={book.title}
            className="w-48 h-64 object-cover mx-auto rounded-lg mb-4"
          />
          <h2 className="text-2xl font-bold text-blue-700 mb-2 text-center">
            {book.title}
          </h2>
          <div className="text-left space-y-2">
            <p><strong>Author:</strong> {book.author}</p>
            <p><strong>Publisher:</strong> {book.publisher}</p>
            <p><strong>Genre:</strong> {book.genre}</p>
            <p><strong>Publication Year:</strong> {book.year}</p>
            <p><strong>Pages:</strong> {book.pages}</p>
            <p><strong>Language:</strong> {book.language}</p>
            <p><strong>ISBN:</strong> {book.isbn}</p>
            <p>
              <strong>Status:</strong>{" "}
              {available ? "Available ✅" : "Rented ❌"}
            </p>
            <p className="mt-2 text-gray-700">{book.description}</p>
          </div>
          {available && (
            <button
              onClick={handleRent}
              className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
            >
              Rent Book
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookInfoPage;