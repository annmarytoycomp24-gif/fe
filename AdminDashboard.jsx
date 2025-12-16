import React, { useState } from "react";
import Navbar from "../components/Navbar";

const AdminDashboard = () => {
  const [books, setBooks] = useState([
      { id: 1, title: "Harry Potter", available: true, img: "src/image/hp.jpeg" },
      { id: 2, title: "Othello", available: false, img: "src/image/ot.jpeg" },
      { id: 3, title: "Hamlet", available: true, img: "src/image/ham.jpg" },
      { id: 4, title: "Alice in Wonderland", available: true, img: "src/image/aiw.jpg" },
      { id: 5, title: "The Jungle Book", available: false, img: "src/image/tjb.jpeg" },
      { id: 6, title: "Cinderella", available: true, img: "src/image/cin.jpg" },
      { id: 7, title: "Snow White", available: true, img: "src/image/sno.jpeg" },
      { id: 8, title: "Peter Pan", available: false, img: "src/image/pp.jpg" },
      { id: 9, title: "Beauty and the Beast", available: true, img: "src/image/be.jpeg" },
      { id: 10, title: "The Little Mermaid", available: false, img: "src/image/mm.jpeg" },
      { id: 11, title: "Aladdin", available: true, img: "src/image/ala.jpg" },
      { id: 12, title: "Tangled", available: true, img: "src/image/ta.jpg" },
      { id: 13, title: "Frozen", available: false, img: "src/image/frozen.jpeg" },
      { id: 14, title: "Moana", available: true, img: "src/image/moana.jpg" },
      { id: 15, title: "Pinocchio", available: true, img: "src/image/pinn.webp" },
      { id: 16, title: "The Lion King", available: false, img: "src/image/lk.jpg" },
      { id: 17, title: "Mulan", available: false, img: "src/image/mulan.jpeg" },
      { id: 18, title: "Spider-Man", available: false, img: "src/image/spi.jpeg" },
      { id: 19, title: "Pekaboo", available: false, img: "src/image/pe.jpeg" },
      { id: 20, title: "Gensis", available: true, img: "src/image/ge.jpg" },
    ]);    

  const [showModal, setShowModal] = useState(false);
  const [editBookId, setEditBookId] = useState(null); // ⭐ NEW

  const [newBook, setNewBook] = useState({
    title: "",
    available: true,
    img: "",
  });

  // ✅ ADD or UPDATE book
  const handleSaveBook = () => {
    if (editBookId === null) {
      // ADD
      setBooks([
        ...books,
        {
          id: books.length + 1,
          ...newBook,
        },
      ]);
    } else {
      // EDIT
      setBooks(
        books.map((book) =>
          book.id === editBookId ? { ...book, ...newBook } : book
        )
      );
    }

    setShowModal(false);
    setEditBookId(null);
    setNewBook({ title: "", available: true, img: "" });
  };

  // ✅ EDIT button click
  const handleEdit = (book) => {
    setEditBookId(book.id);
    setNewBook({
      title: book.title,
      available: book.available,
      img: book.img,
    });
    setShowModal(true);
  };

  // ✅ DELETE
  const handleDelete = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="p-6">
        <h1 className="text-4xl font-bold text-blue-700 mb-4">
          Admin Dashboard
        </h1>

        {/* ADD BUTTON */}
        <button
          onClick={() => {
            setEditBookId(null);
            setNewBook({ title: "", available: true, img: "" });
            setShowModal(true);
          }}
          className="px-5 py-2 mb-5 bg-green-600 text-white rounded-lg"
        >
          + Add New Book
        </button>

        {/* MODAL */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
            <div className="bg-white p-6 rounded-xl w-96">
              <h2 className="text-2xl font-bold mb-4">
                {editBookId ? "Edit Book" : "Add Book"}
              </h2>

              <input
                className="w-full p-2 border rounded mb-3"
                placeholder="Title"
                value={newBook.title}
                onChange={(e) =>
                  setNewBook({ ...newBook, title: e.target.value })
                }
              />

              <input
                className="w-full p-2 border rounded mb-3"
                placeholder="Image URL"
                value={newBook.img}
                onChange={(e) =>
                  setNewBook({ ...newBook, img: e.target.value })
                }
              />

              <select
                className="w-full p-2 border rounded mb-4"
                value={newBook.available}
                onChange={(e) =>
                  setNewBook({
                    ...newBook,
                    available: e.target.value === "true",
                  })
                }
              >
                <option value="true">Available</option>
                <option value="false">Not Available</option>
              </select>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-gray-500 text-white rounded"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveBook}
                  className="px-4 py-2 bg-blue-600 text-white rounded"
                >
                  {editBookId ? "Update" : "Add"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* BOOK GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {books.map((book) => (
            <div key={book.id} className="bg-white rounded-xl shadow">
              <img
                src={book.img}
                alt={book.title}
                className="h-48 w-full object-cover"
              />

              <div className="p-4">
                <h2 className="text-xl font-bold">{book.title}</h2>
                <p
                  className={`mt-2 font-semibold ${
                    book.available ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {book.available ? "Available" : "Not Available"}
                </p>

                <div className="flex gap-3 mt-4">
                  <button
                    onClick={() => handleEdit(book)}
                    className="px-3 py-1 bg-blue-600 text-white rounded"
                  >
                    ✏️ Edit
                  </button>
                  <button
                    onClick={() => handleDelete(book.id)}
                    className="px-3 py-1 bg-red-600 text-white rounded"
                  >
                    🗑 Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
