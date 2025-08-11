import React, { useEffect, useState } from "react";
import BookCard from "../components/BookCard";
import Sidebar from "../components/sidebar";
import { getBooks, issueBook, returnBook } from "../api/book"; 
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const fetchBooks = async () => {
    try {
      const { data } = await getBooks();
      setBooks(data);
      setFilteredBooks(data);
    } catch {
      toast.error("❌ Failed to load books");
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  useEffect(() => {
    const filtered = books.filter((book) =>
      book.title.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredBooks(filtered);
  }, [search, books]);

  const handleIssue = (id) => {
  setLoading(true);
  try {
    
    navigate(`/admin/issue-book?bookId=${id}`);
  } catch (error) {
    toast.error("❌ Could not load issue form");
  } finally {
    setLoading(false);
  }
};


  const handleReturn = async (id) => {
    setLoading(true);
    try {
      await returnBook(id);
      toast.success("✅ Book returned!");
      fetchBooks();
    } catch {
      toast.error("❌ Could not return book");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-dashboard-container">
      {/* Header */}
      <div className="admin-dashboard-header">
        <h1>📚 Library Dashboard</h1>
        <button
          className="logout-btn"
          onClick={() => navigate("/login")}
        >
          Logout
        </button>
      </div>

      <div className="admin-dashboard-content">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Panel */}
        <div className="main-panel">
          {/* Search Box */}
          <div className="bg-white p-4 rounded shadow mb-6">
            <input
              type="text"
              placeholder="Search books by title..."
              className="border p-2 rounded w-full"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {loading && <p className="text-sm text-gray-500 mb-4">Loading...</p>}

          {/* Book List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBooks.length > 0 ? (
              filteredBooks.map((book) => (
                <BookCard
                  key={book._id}
                  book={book}
                  onIssue={handleIssue} 
                  onReturn={handleReturn}
                />
              ))
            ) : (
              <p className="text-gray-500 col-span-full">
                No books match your search.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
