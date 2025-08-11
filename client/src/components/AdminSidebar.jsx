import React from "react";
import { Link } from "react-router-dom";

const AdminSidebar = () => {
  return (
    <aside className="w-64 min-h-screen bg-gradient-to-b from-gray-800 to-gray-700 text-white p-6 shadow-lg">
      <div className="mb-12">
        <img src="/library.jpg" alt="Logo" className="w-12 h-12 mb-2" />
        <h1 className="text-2xl font-bold">Admin Panel</h1>
        <p className="text-sm text-gray-300">Manage Library</p>
      </div>

      <nav className="space-y-4">
        <Link
          to="/admin/dashboard"
          className="block py-2 px-3 rounded hover:bg-gray-600 transition"
        >
          📚 Dashboard
        </Link>
        <Link
          to="/admin/add"
          className="block py-2 px-3 rounded hover:bg-gray-600 transition"
        >
          ➕ Add Book
        </Link>
        <Link
          to="/admin/settings"
          className="block py-2 px-3 rounded hover:bg-gray-600 transition"
        >
          ⚙️ Settings
        </Link>
      </nav>
    </aside>
  );
};

export default AdminSidebar;
