import React, { useState, useEffect } from "react";

const EmployeeForm = ({ onSubmit, initialData, onCancel }) => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
    designation: "",
    salary: "",
    dateOfJoin: "",
    active: false
  });

  useEffect(() => {
    if (initialData) {
      setForm({
        ...initialData,
        dateOfJoin: initialData.dateOfJoin || ""
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      salary: parseFloat(form.salary),
      dateOfJoin: form.dateOfJoin === "" ? null : form.dateOfJoin,
    };
    if (initialData?.id) {
      payload.id = initialData.id;
    }
    onSubmit(payload);
    if (!initialData) {
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        department: "",
        designation: "",
        salary: "",
        dateOfJoin: "",
        active: false
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "30px" }}>
      <h2>{initialData ? "Edit Employee" : "Add New Employee"}</h2>
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={form.firstName}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={form.lastName}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="department"
          placeholder="Department"
          value={form.department}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="designation"
          placeholder="Designation"
          value={form.designation}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="salary"
          placeholder="Salary"
          value={form.salary}
          onChange={handleChange}
          required
          step="0.01"
        />
        <input
          type="date"
          name="dateOfJoin"
          placeholder="Date of Join"
          value={form.dateOfJoin}
          onChange={handleChange}
        />
        <label>
          <input
            type="checkbox"
            name="active"
            checked={form.active}
            onChange={handleChange}
          />{" "}
          Active
        </label>
      </div>
      <button
        type="submit"
        style={{
          marginTop: "10px",
          background: "#28a745",
          color: "#fff",
          padding: "10px 20px",
          border: "none",
          cursor: "pointer"
        }}
      >
        {initialData ? "Update Employee" : "Add Employee"}
      </button>
      {initialData && (
        <button
          type="button"
          onClick={onCancel}
          style={{
            marginLeft: "10px",
            background: "gray",
            color: "#fff",
            padding: "10px 20px",
            border: "none",
            cursor: "pointer"
          }}
        >
          Cancel
        </button>
      )}
    </form>
  );
};

export default EmployeeForm;
