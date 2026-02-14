import EmployeeForm from "../components/EmployeeForm";
import EmployeeList from "../components/EmployeeList";

export default function Employees() {
  return (
    <div className="container">
      <h2>Employee Management</h2>
      <EmployeeForm />
      <EmployeeList />
    </div>
  );
}