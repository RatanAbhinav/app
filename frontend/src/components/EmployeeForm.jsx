import { useState } from "react";
import API from "../api/api";

export default function EmployeeForm() {
  const [form, setForm] = useState({
    employee_id: "",
    full_name: "",
    email: "",
    department: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      await API.post("/employees/", form);
      setMessage("Employee added successfully");
      setForm({
        employee_id: "",
        full_name: "",
        email: "",
        department: "",
      });
    } catch (err) {
      setError(err.response?.data?.detail || "Error adding employee");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="employee_id" value={form.employee_id} placeholder="Employee ID" onChange={handleChange} required />
      <input name="full_name" value={form.full_name} placeholder="Full Name" onChange={handleChange} required />
      <input name="email" value={form.email} placeholder="Email" onChange={handleChange} required />
      <input name="department" value={form.department} placeholder="Department" onChange={handleChange} required />
      <button type="submit">Add Employee</button>

      {message && <p style={{ color: "green" }}>{message}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}

