import API from "../api/api";

export default function EmployeeList({
  employees,
  loading,
  error,
  onDelete,
}) {

  const deleteEmployee = async (id) => {
    await API.delete(`/employees/${id}`);
    if (onDelete) {
      onDelete(); // refresh after delete
    }
  };

  if (loading) return <p>Loading employees...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  const thStyle = {
    textAlign: "left",
    padding: "10px 0",
    borderBottom: "2px solid #ddd",
  };

  const tdStyle = {
    textAlign: "left",
    padding: "10px 0",
    borderBottom: "1px solid #eee",
  };

  return (
    <div>
      <h3>Employee List</h3>

      {employees.length === 0 ? (
        <p>No employees found.</p>
      ) : (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "20px",
          }}
        >
          <thead>
            <tr>
              <th style={thStyle}>Employee ID</th>
              <th style={thStyle}>Name</th>
              <th style={thStyle}>Email</th>
              <th style={thStyle}>Department</th>
              <th style={thStyle}>Action</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td style={tdStyle}>{emp.employee_id}</td>
                <td style={tdStyle}>{emp.full_name}</td>
                <td style={tdStyle}>{emp.email}</td>
                <td style={tdStyle}>{emp.department}</td>
                <td style={tdStyle}>
                  <button onClick={() => deleteEmployee(emp.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
/*import { useEffect, useState } from "react";
import API from "../api/api";

export default function EmployeeList() {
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

  const deleteEmployee = async (id) => {
    await API.delete(`/employees/${id}`);
    fetchEmployees();
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  if (loading) return <p>Loading employees...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  
  const thStyle = {
  textAlign: "left",
  padding: "10px 0",
  borderBottom: "2px solid #ddd",
};

const tdStyle = {
  textAlign: "left",
  padding: "10px 0",
  borderBottom: "1px solid #eee",
};
  return (
    <div>
      <h3>Employee List</h3>
      {employees.length === 0 ? (
        <p>No employees found.</p>
      ) : (
        <table
  style={{
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "20px",
  }}
>
  <thead>
    <tr>
      <th style={thStyle}>ID</th>
      <th style={thStyle}>Name</th>
      <th style={thStyle}>Email</th>
      <th style={thStyle}>Department</th>
      <th style={thStyle}>Action</th>
    </tr>
  </thead>
  <tbody>
    {employees.map((emp) => (
      <tr key={emp.id}>
        <td style={tdStyle}>{emp.employee_id}</td>
        <td style={tdStyle}>{emp.full_name}</td>
        <td style={tdStyle}>{emp.email}</td>
        <td style={tdStyle}>{emp.department}</td>
        <td style={tdStyle}>
          <button onClick={() => deleteEmployee(emp.id)}>
            Delete
          </button>
        </td>
      </tr>
    ))}
  </tbody>
</table>
      )}
    </div>
  );
}
*/