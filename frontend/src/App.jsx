
import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://localhost:8082/employees";

function App() {

  // =========================
  // STATES
  // =========================

  const [employees, setEmployees] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [pageSize] = useState(5);
  const [activePage, setActivePage] = useState("dashboard");

  const [formEmployees, setFormEmployees] = useState([
    { id: "", name: "", department: "", salary: "" }
  ]);

  const [editingId, setEditingId] = useState(null);

  const [editForm, setEditForm] = useState({
    name: "",
    department: "",
    salary: ""
  });

  // Search and Filter States
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("All");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // =========================
  // FILTER EMPLOYEES
  // =========================

  const filteredEmployees = employees.filter((emp) => {

    const search = searchTerm.trim().toLowerCase();

    const matchesSearch =
      emp.name.toLowerCase().includes(search) ||
      String(emp.id).includes(search);

    const matchesDepartment =
      selectedDepartment === "All" ||
      emp.department === selectedDepartment;

    return matchesSearch && matchesDepartment;

  });

  // Get all unique departments
  const departments = [
    ...new Set(employees.map(emp => emp.department))
  ];

  // =========================
  // GET ALL EMPLOYEES
  // =========================

  const fetchEmployees = async () => {
    try {
      const response = await axios.get(API_URL);
      setEmployees(response.data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Unable to load employees. Check backend connection.");
    }
  };

  const fetchEmployeesPage = async (page) => {
    try {
      const response = await axios.get(
        `${API_URL}/page?page=${page}&size=${pageSize}`
      );

      setEmployees(response.data.content);
      setCurrentPage(response.data.number);
      setTotalPages(response.data.totalPages);
      setTotalElements(response.data.totalElements);
      setError("");

    } catch (error) {
      console.error(error);
      setError("Unable to load employees.");
    }
  };

  useEffect(() => {
    fetchEmployeesPage(0);
  }, []);

  // =========================
  // NAVIGATION
  // =========================

  const navigate = (page) => {
    setActivePage(page);
    setMessage("");
    setError("");

    if (page === "employees" || page === "dashboard") {
      fetchEmployees();
    }
  };

  // =========================
  // ADD EMPLOYEE ROW
  // =========================

  const addEmployeeRow = () => {
    setFormEmployees([
      ...formEmployees,
      { id: "", name: "", department: "", salary: "" }
    ]);
  };

  // =========================
  // REMOVE EMPLOYEE ROW
  // =========================

  const removeEmployeeRow = (index) => {

    if (formEmployees.length === 1) {
      setError("At least one employee row is required.");
      return;
    }

    setFormEmployees(
      formEmployees.filter((_, i) => i !== index)
    );

    setError("");
  };

  // =========================
  // HANDLE ADD FORM CHANGES
  // =========================

  const handleChange = (index, event) => {

    const { name, value } = event.target;

    const updatedEmployees = [...formEmployees];

    updatedEmployees[index][name] = value;

    setFormEmployees(updatedEmployees);
  };

  // =========================
  // BULK INSERT EMPLOYEES
  // =========================

  const handleSubmit = async (event) => {

    event.preventDefault();

    setMessage("");
    setError("");

    const invalid = formEmployees.some(emp =>
      emp.id.trim() === "" ||
      emp.name.trim() === "" ||
      emp.department.trim() === "" ||
      emp.salary.trim() === "" ||
      !Number.isInteger(Number(emp.id)) ||
      Number(emp.id) <= 0 ||
      !Number.isFinite(Number(emp.salary)) ||
      Number(emp.salary) < 0
    );

    if (invalid) {
      setError("Please enter valid details in every field.");
      return;
    }

    const ids = formEmployees.map(emp => Number(emp.id));

    if (new Set(ids).size !== ids.length) {
      setError("Duplicate employee IDs found in the form.");
      return;
    }

    const employeeData = formEmployees.map(emp => ({
      id: Number(emp.id),
      name: emp.name.trim(),
      department: emp.department.trim(),
      salary: Number(emp.salary)
    }));

    try {

      setLoading(true);

      const response = await axios.post(API_URL, employeeData);

      setMessage(
        `${response.data.length} employee(s) saved successfully!`
      );

      setFormEmployees([
        { id: "", name: "", department: "", salary: "" }
      ]);

      await fetchEmployees();

      setActivePage("employees");

      setSearchTerm("");
      setSelectedDepartment("All");

    } catch (err) {

      console.error(err);

      setError(
        err.response?.data?.message ||
        "Unable to save employees. Check the backend."
      );

    } finally {
      setLoading(false);
    }
  };

  // =========================
  // OPEN EDIT FORM
  // =========================

  const handleEdit = (emp) => {

    setEditingId(emp.id);

    setEditForm({
      name: emp.name,
      department: emp.department,
      salary: emp.salary
    });

    setMessage("");
    setError("");
  };

  // =========================
  // HANDLE EDIT FORM CHANGES
  // =========================

  const handleEditChange = (event) => {

    const { name, value } = event.target;

    setEditForm({
      ...editForm,
      [name]: value
    });
  };

  // =========================
  // UPDATE EMPLOYEE
  // =========================

  const handleUpdate = async (event) => {

    event.preventDefault();

    setMessage("");
    setError("");

    const salary = Number(editForm.salary);

    if (
      !editForm.name.trim() ||
      !editForm.department.trim() ||
      editForm.salary === "" ||
      !Number.isFinite(salary) ||
      salary < 0
    ) {
      setError("Please enter valid employee details.");
      return;
    }

    const updatedData = {
      name: editForm.name.trim(),
      department: editForm.department.trim(),
      salary: salary
    };

    try {

      setLoading(true);

      await axios.put(
        `${API_URL}/${editingId}`,
        updatedData
      );

      setMessage("Employee updated successfully!");

      setEditingId(null);

      await fetchEmployees();

    } catch (err) {

      console.error(err);

      setError("Unable to update employee.");

    } finally {
      setLoading(false);
    }
  };

  // =========================
  // CANCEL EDIT
  // =========================

  const cancelEdit = () => {
    setEditingId(null);
    setError("");
    setMessage("");
  };

  // =========================
  // DELETE EMPLOYEE
  // =========================

  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) return;

    setMessage("");
    setError("");

    try {

      await axios.delete(`${API_URL}/${id}`);

      setMessage("Employee deleted successfully!");

      if (editingId === id) {
        setEditingId(null);
      }

      await fetchEmployees();

    } catch (err) {

      console.error(err);

      setError("Unable to delete employee.");
    }
  };

  // =========================
  // DASHBOARD DEPARTMENT COUNT
  // =========================

  const departmentCount = new Set(
    employees.map(emp => emp.department)
  ).size;

  // =========================
  // RETURN JSX
  // =========================

  return (

    <div className="app">

      {/* SIDEBAR */}

      <aside className="sidebar">

        <h2>EmployeeHub</h2>

        <p>Management System</p>

        <nav>

          <div
            className={activePage === "dashboard" ? "active" : ""}
            onClick={() => navigate("dashboard")}
          >
            Dashboard
          </div>

          <div
            className={activePage === "employees" ? "active" : ""}
            onClick={() => navigate("employees")}
          >
            Employees
          </div>

          <div
            className={activePage === "add" ? "active" : ""}
            onClick={() => navigate("add")}
          >
            Add Employee
          </div>

        </nav>

      </aside>

      {/* MAIN CONTENT */}

      <main className="main-content">

        {/* =========================
            DASHBOARD
        ========================= */}

        {activePage === "dashboard" && (

          <>

            <header>

              <h1>Employee Dashboard</h1>

              <p>Manage your employee records</p>

            </header>

            <section className="stats">

              <div className="stat-card">

                <h3>Total Employees</h3>

                <h2>{employees.length}</h2>

              </div>

              <div className="stat-card">

                <h3>Departments</h3>

                <h2>{departmentCount}</h2>

              </div>

              <div className="stat-card">

                <h3>System Status</h3>

                <h2>Active</h2>

              </div>

            </section>

          </>

        )}

        {/* =========================
            EMPLOYEE RECORDS
        ========================= */}

        {activePage === "employees" && (

          <section className="employee-section">

            <h2>Employee Records</h2>

            {/* SEARCH AND FILTER */}

            <div className="search-container">

              <input
                type="text"
                placeholder="Search by Employee ID or Name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
              >

                <option value="All">All Departments</option>

                {departments.map(dept => (

                  <option key={dept} value={dept}>
                    {dept}
                  </option>

                ))}

              </select>

            </div>

            {message && (
              <p className="success-message">{message}</p>
            )}

            {error && (
              <p className="error-message">{error}</p>
            )}

            {/* EDIT FORM */}

            {editingId !== null && (

              <form
                className="edit-form"
                onSubmit={handleUpdate}
              >

                <h3>Update Employee - ID: {editingId}</h3>

                <div className="form-grid">

                  <input
                    type="text"
                    name="name"
                    placeholder="Employee Name"
                    value={editForm.name}
                    onChange={handleEditChange}
                    required
                  />

                  <input
                    type="text"
                    name="department"
                    placeholder="Department"
                    value={editForm.department}
                    onChange={handleEditChange}
                    required
                  />

                  <input
                    type="number"
                    name="salary"
                    placeholder="Salary"
                    value={editForm.salary}
                    onChange={handleEditChange}
                    min="0"
                    step="0.01"
                    required
                  />

                </div>

                <button
                  type="submit"
                  className="submit-btn"
                  disabled={loading}
                >
                  {loading ? "Updating..." : "Update Employee"}
                </button>

                <button
                  type="button"
                  className="remove-btn"
                  onClick={cancelEdit}
                >
                  Cancel
                </button>

              </form>

            )}

            {/* EMPLOYEE TABLE */}

            <table>

              <thead>

                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Department</th>
                  <th>Salary</th>
                  <th>Actions</th>
                </tr>

              </thead>

              <tbody>

                {filteredEmployees.map(emp => (

                  <tr key={emp.id}>

                    <td>{emp.id}</td>

                    <td>{emp.name}</td>

                    <td>{emp.department}</td>

                    <td>{emp.salary}</td>

                    <td className="action-cell">

                      <button
                        className="edit-btn"
                        onClick={() => handleEdit(emp)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(emp.id)}
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>
            <div className="pagination">

              <button
                onClick={() => fetchEmployeesPage(currentPage - 1)}
                disabled={currentPage === 0}
              >
                Previous
              </button>

              <span>
                Page {currentPage + 1} of {totalPages}
              </span>

              <button
                onClick={() => fetchEmployeesPage(currentPage + 1)}
                disabled={currentPage >= totalPages - 1}
              >
                Next
              </button>

            </div>

            {filteredEmployees.length === 0 && (

              <p className="empty-message">
                No matching employees found.
              </p>

            )}

          </section>

        )}

        {/* =========================
            ADD MULTIPLE EMPLOYEES
        ========================= */}

        {activePage === "add" && (

          <section className="employee-section">

            <h2>Add Multiple Employees</h2>

            <p className="form-description">
              Enter employee details below.
            </p>

            <form onSubmit={handleSubmit}>

              {formEmployees.map((emp, index) => (

                <div
                  className="employee-form-row"
                  key={index}
                >

                  <h3>Employee {index + 1}</h3>

                  <div className="form-grid">

                    <input
                      type="number"
                      name="id"
                      placeholder="Employee ID"
                      value={emp.id}
                      onChange={(e) => handleChange(index, e)}
                      min="1"
                      required
                    />

                    <input
                      type="text"
                      name="name"
                      placeholder="Employee Name"
                      value={emp.name}
                      onChange={(e) => handleChange(index, e)}
                      required
                    />

                    <input
                      type="text"
                      name="department"
                      placeholder="Department"
                      value={emp.department}
                      onChange={(e) => handleChange(index, e)}
                      required
                    />

                    <input
                      type="number"
                      name="salary"
                      placeholder="Salary"
                      value={emp.salary}
                      onChange={(e) => handleChange(index, e)}
                      min="0"
                      step="0.01"
                      required
                    />

                  </div>

                  <button
                    type="button"
                    className="remove-btn"
                    onClick={() => removeEmployeeRow(index)}
                  >
                    Remove
                  </button>

                </div>

              ))}

              <button
                type="button"
                className="add-btn"
                onClick={addEmployeeRow}
              >
                + Add Another Employee
              </button>

              <button
                type="submit"
                className="submit-btn"
                disabled={loading}
              >
                {loading ? "Saving..." : "Submit All Employees"}
              </button>

              {error && (
                <p className="error-message">{error}</p>
              )}

              {message && (
                <p className="success-message">{message}</p>
              )}

            </form>

          </section>

        )}

      </main>

    </div>

  );

}

export default App;
