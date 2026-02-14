export default function Navbar({ setPage }) {
  const navStyle = {
    backgroundColor: "#1976d2",
    padding: "18px 30px",
    display: "flex",
    gap: "30px",
    alignItems: "center",
  };

  const buttonStyle = {
    background: "none",
    border: "none",
    color: "white",
    fontSize: "18px",
    fontWeight: "600",
    cursor: "pointer",
    letterSpacing: "0.5px",
  };

  return (
    <div style={navStyle}>
      <button style={buttonStyle} onClick={() => setPage("dashboard")}>
        Dashboard
      </button>

      <button style={buttonStyle} onClick={() => setPage("employees")}>
        Employees
      </button>

      <button style={buttonStyle} onClick={() => setPage("attendance")}>
        Attendance
      </button>
    </div>
  );
}
