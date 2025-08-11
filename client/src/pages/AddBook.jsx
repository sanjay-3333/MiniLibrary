import React, { useState } from "react";
import AdminSidebar from "../components/AdminSidebar";
import axios from "axios";
import { toast } from "react-toastify";
import "./AddBook.css";

const AddBook = () => {
  const [title, setTitle] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title) return toast.error("Title is required");

    try {
      await axios.post("http://localhost:5000/api/books", { title });
      toast.success("✅ Book added!");
      setTitle("");
    } catch (err) {
      toast.error("❌ Failed to add book");
    }
  };

  return (
    <div className="admin-dashboard-container">
      {/* Header bar */}
      <div className="admin-dashboard-header">
        <h1>➕ Add Book</h1>
        <button className="logout-btn">Logout</button>
      </div>

      {/* Content area: sidebar + main */}
      <div className="admin-dashboard-content">
        <AdminSidebar />
        <main className="main-panel">
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Book title"
              className="w-full mb-4 p-2 border rounded"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Add Book
            </button>
          </form>
        </main>
      </div>
    </div>
  );
};

export default AddBook;
