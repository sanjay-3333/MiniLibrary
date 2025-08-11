import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const IssueBook = () => {
  const [searchParams] = useSearchParams();
  const bookId = searchParams.get("bookId");

  const [userId, setUserId] = useState("");
  const [issueDate, setIssueDate] = useState("");
  const [returnDate, setReturnDate] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/issuedbooks", {
        bookId,
        userId,
        issueDate,
        returnDate,
      });

      toast.success("✅ Book issued successfully!");
      navigate("/admin/home");
    } catch (error) {
      console.error(error);
      toast.error("❌ Failed to issue book");
    }
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-white shadow rounded">
      <h2 className="text-2xl font-bold mb-4">📖 Issue Book</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label>User ID</label>
          <input
            type="text"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            required
            className="border p-2 rounded w-full"
          />
        </div>

        <div className="mb-4">
          <label>Issue Date</label>
          <input
            type="date"
            value={issueDate}
            onChange={(e) => setIssueDate(e.target.value)}
            required
            className="border p-2 rounded w-full"
          />
        </div>

        <div className="mb-4">
          <label>Return Date</label>
          <input
            type="date"
            value={returnDate}
            onChange={(e) => setReturnDate(e.target.value)}
            required
            className="border p-2 rounded w-full"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-500 text-white py-2 px-4 rounded"
        >
          Issue
        </button>
      </form>
    </div>
  );
};

export default IssueBook;
