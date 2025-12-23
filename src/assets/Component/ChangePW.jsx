import React, { useState } from "react";

export default function ChangePassword() {
  const [form, setForm] = useState({
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.newPassword !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    console.log("Password changed to:", form.newPassword);
  };

  return (
    <>
      <style>{`
        html, body, #root {
          height: 100%;
          width: 100%;
          margin: 0;
        }

        .center-page {
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background-color: #eef2f5;
        }

        .change-card {
          width: 340px;
          padding: 2rem;
          background: white;
          border-radius: 8px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }

        .change-card h2 {
          text-align: center;
          margin-bottom: 1.5rem;
        }

        .change-card input {
          width: 100%;
          padding: 10px;
          margin-bottom: 1rem;
          border-radius: 4px;
          border: 1px solid #ccc;
        }

        .change-card button {
          width: 100%;
          padding: 10px;
          background-color: #17a2b8;
          color: white;
          border: none;
          border-radius: 4px;
          cursor: pointer;
        }

        .change-card button:hover {
          background-color: #117a8b;
        }
      `}</style>

      <div className="center-page">
        <form className="change-card" onSubmit={handleSubmit}>
          <h2>Change Password</h2>

          <input
            type="password"
            name="newPassword"
            placeholder="New Password"
            value={form.newPassword}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange}
            required
          />

          <button type="submit">Update Password</button>
        </form>
      </div>
    </>
  );
}
