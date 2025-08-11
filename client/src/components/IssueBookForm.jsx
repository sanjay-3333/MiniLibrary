import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";

export default function IssueBookForm() {
  const navigate = useNavigate();
  const { bookId } = useParams(); 

  const [userId, setUserId] = useState("");
  const [issueDate, setIssueDate] = useState("");
  const [returnDate, setReturnDate] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/issue", {
        bookId,
        userId,
        issueDate,
        returnDate,
      });
      toast.success("✅ Book issued successfully!");
      navigate("/"); 
    } catch (err) {
      toast.error(err.response?.data?.error || "❌ Failed to issue book");
    }
  };

  return (
    <div className="form-container">
      <h2>Issue Book</h2>
      <form onSubmit={handleSubmit}>
        <div>
            <label>Book ID:</label>
          <input
            type="text"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            required
          />
        </div>
        <div>
          <label>User ID:</label>
          <input
            type="text"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Issue Date:</label>
          <input
            type="date"
            value={issueDate}
            onChange={(e) => setIssueDate(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Return Date:</label>
          <input
            type="date"
            value={returnDate}
            onChange={(e) => setReturnDate(e.target.value)}
            required
          />
        </div>

        <button type="submit">Issue</button>
      </form>
    </div>
  );
}
