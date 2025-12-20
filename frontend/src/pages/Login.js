import { useState } from "react";
import { apiRequest } from "../api/api";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await apiRequest("/auth/login", "POST", form);
      localStorage.setItem("token", data.access_token);
      alert("Login successful");
      window.location.reload(); 
      setForm({ email: "", password: "" });
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <>
      <h2>Login</h2>
      <p style={{ color: "#475569", fontSize: "14px", marginBottom: "20px" }}>
        Sign in using your registered email and password.
      </p>


      <form onSubmit={handleSubmit}>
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

        <button type="submit">Login</button>
      </form>
    </>
  );
}
