import { useEffect, useState } from "react";

import {
  Plus,
  Search,
  RefreshCw,
} from "lucide-react";

import EmployeeTable from "../components/EmployeeTable";
import EmployeeForm from "../components/EmployeeForm";

import {
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from "../api/employeeApi";

import { getDepartments } from "../api/departmentApi";

import { getErrorMessage } from "../utils/formatters";

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);

  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] =
    useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [error, setError] = useState("");
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [selectedEmployee, setSelectedEmployee] =
    useState(null);

  const loadData = async () => {
    setLoading(true);
    setError("");

    try {
      const [employeeData, departmentData] =
        await Promise.all([
          getEmployees(),
          getDepartments(),
        ]);

      setEmployees(employeeData);
      setDepartments(departmentData);

    } catch (err) {
      setError(getErrorMessage(err));

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAdd = () => {
    setSelectedEmployee(null);
    setFormError("");
    setSuccess("");
    setShowForm(true);
  };

  const handleEdit = (employee) => {
    setSelectedEmployee(employee);
    setFormError("");
    setSuccess("");
    setShowForm(true);
  };

  const handleSave = async (formData) => {
    setSaving(true);
    setFormError("");
    setSuccess("");

    try {
      if (selectedEmployee) {
        await updateEmployee(
          selectedEmployee.id,
          formData
        );

        setSuccess("Employee updated successfully.");

      } else {
        await createEmployee(formData);

        setSuccess("Employee created successfully.");
      }

      setShowForm(false);
      setSelectedEmployee(null);

      await loadData();

    } catch (err) {
      setFormError(getErrorMessage(err));

    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (employee) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${employee.name}?`
    );

    if (!confirmed) return;

    setDeleting(true);
    setError("");
    setSuccess("");

    try {
      await deleteEmployee(employee.id);

      setSuccess("Employee deleted successfully.");

      await loadData();

    } catch (err) {
      setError(getErrorMessage(err));

    } finally {
      setDeleting(false);
    }
  };

  const filteredEmployees = employees.filter(
    (employee) => {
      const query = search.trim().toLowerCase();

      const matchesSearch = [
        employee.name,
        employee.email,
        employee.job_title,
      ].some((value) =>
        String(value ?? "")
          .toLowerCase()
          .includes(query)
      );

      const matchesDepartment =
        departmentFilter === "" ||
        Number(employee.department_id) ===
          Number(departmentFilter);

      return matchesSearch && matchesDepartment;
    }
  );

  return (
    <div className="page">

      <div className="page-header">

        <div>
          <h1>Employees</h1>
          <p>Manage your employee directory</p>
        </div>

        <button
          className="primary-button"
          onClick={handleAdd}
          disabled={
            loading ||
            saving ||
            deleting ||
            departments.length === 0
          }
        >
          <Plus size={20} />
          Add Employee
        </button>

      </div>

      {success && (
        <div className="success-message">
          {success}
        </div>
      )}

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {!loading && !error && departments.length === 0 && (
        <div className="info-message">
          Create a department before adding employees.
        </div>
      )}

      <div className="panel">

        <div className="table-toolbar">

          <div className="search-box">

            <Search size={19} />

            <input
              placeholder="Search employees..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />

          </div>

          <select
            className="filter-select"
            value={departmentFilter}
            onChange={(event) =>
              setDepartmentFilter(event.target.value)
            }
          >
            <option value="">All Departments</option>

            {departments.map((department) => (
              <option
                key={department.id}
                value={department.id}
              >
                {department.name}
              </option>
            ))}

          </select>

          <button
            className="secondary-button"
            onClick={loadData}
            disabled={loading || saving || deleting}
          >
            <RefreshCw size={17} />
            Refresh
          </button>

        </div>

        <div className="table-summary">
          Showing {filteredEmployees.length} of{" "}
          {employees.length} employees
        </div>

        {loading ? (
          <div className="loading">
            Loading employees...
          </div>
        ) : (
          <EmployeeTable
            employees={filteredEmployees}
            departments={departments}
            onEdit={handleEdit}
            onDelete={handleDelete}
            busy={saving || deleting}
          />
        )}

      </div>

      {showForm && (
        <EmployeeForm
          key={selectedEmployee?.id ?? "new"}
          employee={selectedEmployee}
          departments={departments}
          onSubmit={handleSave}
          onClose={() => setShowForm(false)}
          saving={saving}
          error={formError}
        />
      )}

    </div>
  );
}

export default Employees;