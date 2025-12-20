import { useState } from "react";
import { apiRequest } from "../api/api";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    aadhaar: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await apiRequest("/auth/register", "POST", form);
      alert("Registration successful. Please login.");
      setForm({ name: "", email: "", password: "", aadhaar: "" });
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <>
      <h2>Register</h2>
      <p style={{ color: "#475569", fontSize: "14px", marginBottom: "20px" }}>
        Create a new account to access your secure profile.
      </p>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <input
          name="aadhaar"
          placeholder="Aadhaar"
          value={form.aadhaar}
          onChange={handleChange}
          required
        />

        <button type="submit">Register</button>
      </form>
    </>
  );
}
