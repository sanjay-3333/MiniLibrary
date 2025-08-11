import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const SettingsForm = () => {
  const [formData, setFormData] = useState({
    email: "",
    notifications: false,
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password && formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      const { confirmPassword, ...payload } = formData; 
      const res = await axios.put("http://localhost:5000/api/admin/settings", payload);

      if (res.status === 200) {
        toast.success("Settings updated successfully");
        setFormData({ ...formData, password: "", confirmPassword: "" }); 
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to update settings");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <h2>Admin Settings</h2>

      <label>Email:</label>
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Enter new email"
        style={inputStyle}
      />

      <label>
        <input
          type="checkbox"
          name="notifications"
          checked={formData.notifications}
          onChange={handleChange}
        />
        Enable Notifications
      </label>

      <label>New Password:</label>
      <input
        type="password"
        name="password"
        value={formData.password}
        onChange={handleChange}
        placeholder="Enter new password"
        style={inputStyle}
      />

      <label>Confirm Password:</label>
      <input
        type="password"
        name="confirmPassword"
        value={formData.confirmPassword}
        onChange={handleChange}
        placeholder="Re-enter new password"
        style={inputStyle}
      />

      <button type="submit" style={buttonStyle}>Update Settings</button>
    </form>
  );
};

export default SettingsForm;

// Optional styles
const formStyle = {
  maxWidth: "400px",
  margin: "0 auto",
  padding: "20px",
  border: "1px solid #ccc",
  borderRadius: "8px",
  background: "#f9f9f9"
};

const inputStyle = {
  width: "100%",
  padding: "8px",
  marginBottom: "10px"
};

const buttonStyle = {
  padding: "10px 20px",
  backgroundColor: "#007bff",
  color: "#fff",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer"
};
