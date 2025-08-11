import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="w-64 min-h-screen bg-gradient-to-b from-blue-900 to-blue-700 text-white p-6 shadow-lg">
      <div className="mb-12">
        <img src="/library.jpg" alt="Logo" className="w-12 h-12 mb-2" />
        <h1 className="text-2xl font-bold">Mini Library</h1>
      </div>

      <nav className="space-y-4">
        <Link to="/admin/dashboard" className="block hover:text-blue-300">
          📚 Books
        </Link>
        <Link to="/admin/add" className="block hover:text-blue-300">
          🛠️ Admin Panel
        </Link>
      </nav>
    </aside>
  );
};

export default Sidebar;
