import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import { Link, useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const [book, setBook] = useState({ title: "" });
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [logs, setLogs] = useState([]);
  const [analytics, setAnalytics] = useState({ total: 0, available: 0, issued: 0 });

  const navigate = useNavigate();
  const fetchBooks = async () => {
    try {
      const { data } = await axios.get("http://localhost:5000/api/books");
      setBooks(data);
    } catch {
      toast.error("Failed to fetch books");
    }
  };

  const fetchAnalytics = async () => {
    try {
      const { data } = await axios.get("http://localhost:5000/api/analytics");
      setAnalytics(data);
    } catch {
      toast.error("Failed to fetch analytics");
    }
  };

  const fetchLogs = async () => {
    try {
      const { data } = await axios.get("http://localhost:5000/api/logs");
      setLogs(data);
    } catch {
      toast.error("Failed to fetch logs");
    }
  };

  useEffect(() => {
    fetchBooks();
    fetchAnalytics();
    fetchLogs();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!book.title.trim()) return toast.warn("Book title cannot be empty");

    try {
      await axios.post("http://localhost:5000/api/books", book);
      setBook({ title: "" });
      fetchBooks();
      fetchAnalytics();
      fetchLogs();
      toast.success("Book added successfully");
    } catch {
      toast.error("Failed to add book");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/books/${id}`);
      fetchBooks();
      fetchAnalytics();
      fetchLogs();
      toast.success("Book deleted successfully");
    } catch {
      toast.error("Failed to delete book");
    }
  };

  const filteredBooks = books.filter((b) =>
    b.title.toLowerCase().includes(search.toLowerCase())
  );

  const pieData = [
    { name: "Available", value: analytics.available },
    { name: "Issued", value: analytics.issued },
  ];
  const COLORS = ["#4CAF50", "#F44336"];

  return (
    <div className="admin-dashboard-container">
      {/* Header */}
      <div className="admin-dashboard-header">
        <h1>📊 Admin Dashboard</h1>
        <button className="logout-btn">Logout</button>
      </div>

      <div className="admin-dashboard-content">
        {/* Sidebar */}
        <div className="sidebar">
          <h3>Navigation</h3>
          <Link to="/admin/dashboard">Dashboard</Link>
          <Link to="/admin/add">Add Book</Link>
          
          <Link to="/admin/settings">Settings</Link>
        </div>

        {/* Main panel */}
        <div className="main-panel">
          {/* Analytics Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-4 rounded shadow">
              <h3 className="text-xl font-bold">📚 Total Books</h3>
              <p className="text-2xl">{analytics.total}</p>
            </div>
            <div className="bg-white p-4 rounded shadow">
              <h3 className="text-xl font-bold">✅ Available</h3>
              <p className="text-2xl">{analytics.available}</p>
            </div>
            <div className="bg-white p-4 rounded shadow">
              <h3 className="text-xl font-bold">🚫 Issued</h3>
              <p className="text-2xl">{analytics.issued}</p>
            </div>
          </div>

          {/* Pie Chart */}
          <div className="flex justify-center mb-10">
            <PieChart width={400} height={300}>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" height={36} />
            </PieChart>
          </div>

          {/* Add Book Form */}
          <form onSubmit={handleSubmit} className="mb-6 flex gap-4 items-center">
            <input
              type="text"
              value={book.title}
              onChange={(e) => setBook({ title: e.target.value })}
              placeholder="Enter book title"
              className="border p-2 rounded w-full"
            />
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
              Add Book
            </button>
          </form>

          {/* Search Input */}
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search books..."
            className="border p-2 rounded w-full mb-4"
          />

          {/* Book List */}
          <ul className="space-y-2 mb-10">
            {filteredBooks.map((b) => (
              <li
                key={b._id}
                className="bg-white p-4 rounded shadow flex justify-between items-center"
              >
                <span>{b.title}</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => navigate(`/admin/issue?bookId=${b._id}`)}
                    className="bg-green-600 text-white px-3 py-1 rounded"
                  >
                    Issue
                  </button>
                  <button
                    onClick={() => handleDelete(b._id)}
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>

          {/* Recent Activity Logs */}
          <div className="bg-gray-100 p-4 rounded shadow">
            <h3 className="text-xl font-bold mb-4">📝 Recent Activity</h3>
            <ul className="space-y-2 max-h-60 overflow-y-auto">
              {logs.length > 0 ? (
                logs.map((log, index) => (
                  <li key={index} className="text-sm">
                    <span className="font-medium">{log.action}</span> — {log.bookTitle}{" "}
                    <span className="text-gray-500 text-xs">
                      ({new Date(log.timestamp).toLocaleString()})
                    </span>
                  </li>
                ))
              ) : (
                <li className="text-sm text-gray-500">No recent activity</li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
