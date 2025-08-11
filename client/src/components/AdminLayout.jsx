import React from "react";
import AdminSidebar from "./AdminSidebar";

const AdminLayout = ({ title, children }) => {
  return (
    <div className="admin-dashboard-container">
      {/* Header bar */}
      <div className="admin-dashboard-header">
        <h1>{title}</h1>
        <button className="logout-btn">Logout</button>
      </div>

      {/* Sidebar + main content */}
      <div className="admin-dashboard-content">
        <AdminSidebar />
        <main className="main-panel">{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;
