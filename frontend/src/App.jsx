import React, { useState, useEffect } from "react";
import axios from "axios";
import EmployeeList from "./components/EmployeeList";
import EmployeeForm from "./components/EmployeeForm";

const App = () => {
  const [employees, setEmployees] = useState([]);
  const [editingEmployee, setEditingEmployee] = useState(null);

  const fetchEmployees = async () => {
    try {
      const res = await axios.get("/api/employees");
      setEmployees(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const addEmployee = async (employee) => {
    try {
      await axios.post("/api/employee", employee);
      fetchEmployees();
    } catch (err) {
      console.error(err);
    }
  };

  const updateEmployee = async (employee) => {
    try {
      await axios.put("/api/employee", employee);
      fetchEmployees();
      setEditingEmployee(null);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteEmployee = async (id) => {
    try {
      await axios.delete(`/api/employee/${id}`);
      fetchEmployees();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ maxWidth: "900px", margin: "auto", padding: "20px" }}>
      <h1>Employee Management System</h1>
      {editingEmployee ? (
        <EmployeeForm
          initialData={editingEmployee}
          onSubmit={updateEmployee}
          onCancel={() => setEditingEmployee(null)}
        />
      ) : (
        <>
          <EmployeeForm onSubmit={addEmployee} />
          <EmployeeList
            employees={employees}
            onEdit={setEditingEmployee}
            onDelete={deleteEmployee}
          />
        </>
      )}
    </div>
  );
};

export default App;
