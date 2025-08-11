
import React, { useState, useEffect } from "react";
import axios from "axios";
import AdminSidebar from "../components/AdminSidebar";
import "./Settings.css";

const API_BASE_URL = "http://localhost:5000/api/users";

const Settings = () => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [staffName, setStaffName] = useState("");
  const [staffEmail, setStaffEmail] = useState("");
  const [staffList, setStaffList] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchStaff = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem("adminToken");
        if (!token) {
          alert("You are not logged in as admin.");
          return;
        }

        const config = {
          headers: { Authorization: `Bearer ${token}` },
        };

        console.log("GET", API_BASE_URL);
        const res = await axios.get(API_BASE_URL, config);
        console.log("✅ Users fetched:", res.data);

        setStaffList(res.data);
      } catch (error) {
        console.error("❌ Error fetching users:", {
          message: error.message,
          status: error.response?.status,
          statusText: error.response?.statusText,
          data: error.response?.data,
          requestUrl: error.config?.url,
        });

        let errMsg =
          error.response?.data?.error ||
          error.response?.data?.message ||
          error.message;

        if (error.response?.status === 404) {
          errMsg = "User API route not found (check backend route).";
        }
        if (error.response?.status === 401) {
          errMsg = "Unauthorized. Please log in again.";
        }

        alert(`Failed to fetch users: ${errMsg}`);
      }
      setLoading(false);
    };

    fetchStaff();
  }, []);

  const handlePasswordChange = (e) => {
    e.preventDefault();
    if (!currentPassword || !newPassword) {
      alert("Please fill in both password fields.");
      return;
    }
    alert("Password updated successfully!");
    setCurrentPassword("");
    setNewPassword("");
  };

  const handleAddStaff = async (e) => {
    e.preventDefault();
    if (!staffName || !staffEmail) {
      alert("Please fill in both staff name and email.");
      return;
    }

    try {
      const token = localStorage.getItem("adminToken");
      if (!token) {
        alert("You are not logged in as admin.");
        return;
      }

      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      };

      console.log("POST", API_BASE_URL, { name: staffName, email: staffEmail });

      const res = await axios.post(
        API_BASE_URL,
        { name: staffName, email: staffEmail },
        config
      );

      setStaffList((prev) => [res.data, ...prev]);
      alert("Staff added successfully!");
      setStaffName("");
      setStaffEmail("");
    } catch (error) {
      console.error("❌ Error adding staff:", {
        message: error.message,
        status: error.response?.status,
        statusText: error.response?.statusText,
        data: error.response?.data,
        requestUrl: error.config?.url,
      });

      let errMsg =
        error.response?.data?.error ||
        error.response?.data?.message ||
        "Failed to add staff.";

      if (error.response?.status === 409) {
        errMsg = "Staff with this email already exists.";
      }
      if (error.response?.status === 404) {
        errMsg = "User API route not found.";
      }

      alert(errMsg);
    }
  };

  return (
    <>
      <div className="admin-dashboard-container">
        {/* Header */}
        <div className="admin-dashboard-header">
          <h1>⚙️ Settings</h1>
          <button
            className="logout-btn"
            onClick={() => {
              localStorage.removeItem("adminToken");
              window.location.href = "/admin";
            }}
          >
            Logout
          </button>
        </div>

        {/* Sidebar + Main content */}
        <div className="admin-dashboard-content">
          <AdminSidebar />
          <main className="main-panel">
            <div className="main-panel-inner">
              {/* Change Password */}
              <div className="section">
                <h3>🔒 Change Password</h3>
                <form onSubmit={handlePasswordChange}>
                  <label>Current Password</label>
                  <input
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="Enter current password"
                  />
                  <label>New Password</label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter new password"
                  />
                  <button type="submit" className="primary-btn">
                    Update Password
                  </button>
                </form>
              </div>

              {/* Manage Staff */}
              <div className="section">
                <h3>👥 Manage Staff/Users</h3>
                <form onSubmit={handleAddStaff}>
                  <label>Name</label>
                  <input
                    type="text"
                    value={staffName}
                    onChange={(e) => setStaffName(e.target.value)}
                    placeholder="Enter name"
                  />
                  <label>Email</label>
                  <input
                    type="email"
                    value={staffEmail}
                    onChange={(e) => setStaffEmail(e.target.value)}
                    placeholder="Enter email"
                  />
                  <button type="submit" className="primary-btn">
                    Add Staff
                  </button>
                </form>

                {/* Existing Users */}
                <div>
                  <h4>📄 Existing Users</h4>
                  {loading ? (
                    <p>Loading users...</p>
                  ) : (
                    <ul className="user-list">
                      {staffList.map((staff) => (
                        <li key={staff._id}>
                          {staff.name} ({staff.email})
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default Settings;
