import { useState } from "react";
import API from "../api/api";

export default function AttendanceList() {
  const [employeeId, setEmployeeId] = useState("");
  const [records, setRecords] = useState([]);

  const fetchAttendance = async () => {
    const res = await API.get(`/attendance/${employeeId}`);
    setRecords(res.data);
  };

  return (
    <div>
      <h3>View Attendance</h3>
      <input
        placeholder="Employee ID (numeric)"
        onChange={(e) => setEmployeeId(e.target.value)}
      />
      <button onClick={fetchAttendance}>Fetch</button>

      {records.map((rec) => (
        <div key={rec.id}>
          {rec.date} - {rec.status}
        </div>
      ))}
    </div>
  );
}