import { useEffect, useState } from "react";
import API from "../api/api";
import EmployeeForm from "./EmployeeForm";
import EmployeeList from "./EmployeeList";

export default function EmployeesPage() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const res = await API.get("/employees/");
      setEmployees(res.data);
      setError("");
    } catch {
      setError("Failed to load employees");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <div>
      <EmployeeForm onEmployeeAdded={fetchEmployees} />
      <EmployeeList
        employees={employees}
        loading={loading}
        error={error}
        onDelete={fetchEmployees}
      />
    </div>
  );
}