import { useState } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Attendance from "./pages/Attendance";

function App() {
  const [page, setPage] = useState("dashboard");

  return (
    <>
      <Navbar setPage={setPage} />
      {page === "dashboard" && <Dashboard />}
      {page === "employees" && <Employees />}
      {page === "attendance" && <Attendance />}
    </>
  );
}

export default App;