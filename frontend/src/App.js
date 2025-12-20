import Register from "./pages/Register";
import Login from "./pages/Login";
import Profile from "./pages/Profile";

function App() {
  const token = localStorage.getItem("token");

  return (
    <>
      <header style={styles.header}>
        <div style={styles.logo}>SecurePortal</div>
        <div style={styles.subtitle}>
          Internal User Management System
        </div>
      </header>

      <div className="container">
        {!token ? (
          <>
            <div className="card">
              <Register />
            </div>

            <div className="card">
              <Login />
            </div>
          </>
        ) : (
          <Profile />
        )}
      </div>

      <footer style={styles.footer}>
        © 2025 SecurePortal. All rights reserved.
      </footer>
    </>
  );
}

const styles = {
  header: {
    position: "fixed",
    top: 0,
    width: "100%",
    padding: "18px 0",
    background: "rgba(15,23,42,0.85)",
    backdropFilter: "blur(10px)",
    textAlign: "center",
    zIndex: 100,
  },
  logo: {
    color: "#f8fafc",
    fontSize: "20px",
    fontWeight: 600,
    letterSpacing: "0.5px",
  },
  subtitle: {
    color: "#cbd5e1",
    fontSize: "13px",
    marginTop: "4px",
  },
  footer: {
    marginTop: "80px",
    padding: "24px 0",
    textAlign: "center",
    color: "#cbd5e1",
    fontSize: "12px",
  },
};

export default App;


