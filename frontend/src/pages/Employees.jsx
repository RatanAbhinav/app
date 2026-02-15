import { useEffect, useState } from "react";
import API from "../api/api";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeList from "../components/EmployeeList";

export default function Employees() {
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
      <h2>Employees</h2>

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
/*import EmployeeForm from "../components/EmployeeForm";
import EmployeeList from "../components/EmployeeList";

export default function Employees() {
  return (
    <div className="container">
      <h2>Employee Management</h2>
      <EmployeeForm />
      <EmployeeList />
    </div>
  );
}*/