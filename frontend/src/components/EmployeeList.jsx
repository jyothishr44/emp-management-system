import React from "react";

const EmployeeList = ({ employees, onEdit, onDelete }) => {
  return (
    <div>
      <h2>Employee List</h2>
      {employees.length === 0 ? (
        <p>No employees found.</p>
      ) : (
        <table
          border="1"
          cellPadding="10"
          cellSpacing="0"
          width="100%"
          style={{ borderCollapse: "collapse" }}
        >
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Dept</th>
              <th>Designation</th>
              <th>Salary</th>
              <th>Date of Join</th>
              <th>Active</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.firstName} {emp.lastName}</td>
                <td>{emp.email}</td>
                <td>{emp.department}</td>
                <td>{emp.designation}</td>
                <td>{emp.salary}</td>
                <td>{emp.dateOfJoin}</td>
                <td>{emp.active ? "Yes" : "No"}</td>
                <td>
                  <button
                    style={{
                      background: "#ffc107",
                      color: "#000",
                      border: "none",
                      padding: "5px 10px",
                      cursor: "pointer",
                      marginRight: "5px"
                    }}
                    onClick={() => onEdit(emp)}
                  >
                    Edit
                  </button>
                  <button
                    style={{
                      background: "#dc3545",
                      color: "#fff",
                      border: "none",
                      padding: "5px 10px",
                      cursor: "pointer"
                    }}
                    onClick={() => onDelete(emp.id)}
                  >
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
};

export default EmployeeList;
