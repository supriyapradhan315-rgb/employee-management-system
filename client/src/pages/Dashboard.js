import React, { useEffect, useState } from "react";
import axios from "axios";
import "../App.css";

// API URL (use .env in production)
const API = "https://employee-management-system-o6zp.onrender.com/api/employees";

export default function Dashboard() {
  const [employees, setEmployees] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [job, setJob] = useState("");

  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);

  // FETCH EMPLOYEES
  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const res = await axios.get(API);
      setEmployees(res.data);
    } catch (error) {
      console.log(error);
      alert("Failed to fetch employees");
    } finally {
      setLoading(false);
    }
  };

  // CLEAR FORM
  const clearForm = () => {
    setName("");
    setEmail("");
    setPhone("");
    setJob("");
    setEditId(null);
  };

  // ADD EMPLOYEE
  const addEmployee = async () => {
    if (!name || !email || !phone || !job) {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.post(API, {
        name,
        email,
        phone,
        job,
      });

      alert("Employee Added Successfully");
      fetchEmployees();
      clearForm();
    } catch (error) {
      console.log(error);
      alert("Failed to add employee");
    }
  };

  // UPDATE EMPLOYEE
  const updateEmployee = async () => {
    if (!editId) return;

    try {
      await axios.put(`${API}/${editId}`, {
        name,
        email,
        phone,
        job,
      });

      alert("Employee Updated Successfully");
      fetchEmployees();
      clearForm();
    } catch (error) {
      console.log(error);
      alert("Failed to update employee");
    }
  };

  // DELETE EMPLOYEE
  const deleteEmployee = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);

      alert("Employee Deleted Successfully");
      fetchEmployees();
    } catch (error) {
      console.log(error);
      alert("Failed to delete employee");
    }
  };

  // EDIT EMPLOYEE
  const editEmployee = (emp) => {
    setName(emp.name);
    setEmail(emp.email);
    setPhone(emp.phone);
    setJob(emp.job);
    setEditId(emp._id);
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Employee Management System</h1>

        {/* FORM */}
        <div className="form">
          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="text"
            placeholder="Enter Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <input
            type="text"
            placeholder="Enter Job"
            value={job}
            onChange={(e) => setJob(e.target.value)}
          />

          <button onClick={editId ? updateEmployee : addEmployee}>
            {editId ? "Update Employee" : "Add Employee"}
          </button>
        </div>

        {/* LIST */}
        <h2>Employee List</h2>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Job</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {employees?.length > 0 ? (
                employees.map((emp, index) => (
                  <tr key={emp._id}>
                    <td>{index + 1}</td>
                    <td>{emp.name}</td>
                    <td>{emp.email}</td>
                    <td>{emp.phone}</td>
                    <td>{emp.job}</td>

                    <td>
                      <button
                        className="edit"
                        onClick={() => editEmployee(emp)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete"
                        onClick={() => deleteEmployee(emp._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6">No Employees Found</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}