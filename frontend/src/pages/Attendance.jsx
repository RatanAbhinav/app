import AttendanceForm from "../components/AttendanceForm";
import AttendanceList from "../components/AttendanceList";

export default function Attendance() {
  return (
    <div className="container">
      <h2>Attendance Management</h2>
      <AttendanceForm />
      <AttendanceList />
    </div>
  );
}