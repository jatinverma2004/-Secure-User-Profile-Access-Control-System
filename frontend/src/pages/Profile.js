import { useEffect, useState } from "react";
import { apiRequest } from "../api/api";

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProfile() {
      try {
        const data = await apiRequest("/profile");
        setProfile(data);
      } catch (err) {
        setError(err.message);
      }
    }

    loadProfile();
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  if (error) {
    return (
      <div className="card">
        <h2>Unauthorized</h2>
        <p>{error}</p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="card">
        <p>Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>My Profile</h2>

      <p><strong>Name:</strong> {profile.name}</p>
      <p><strong>Email:</strong> {profile.email}</p>
      <p><strong>Aadhaar:</strong> {profile.aadhaar}</p>
      <p><strong>Account Created:</strong> {new Date(profile.created_at).toLocaleString()}</p>

      

    <button
        onClick={() => {
            localStorage.removeItem("token");
            window.location.reload();
        }}
        style={{
            padding: "10px 18px",
            borderRadius: "8px",
            background: "#ef4444",
            color: "#fff",
            border: "none",
            cursor: "pointer",
            marginTop: "20px",
            }}
        >
            Logout
        </button>

    </div>
  );
}
