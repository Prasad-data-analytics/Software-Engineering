import { useEffect, useState } from "react";

import {
  Building2,
  Plus,
  Users,
  X,
  Save,
} from "lucide-react";

import {
  getDepartments,
  createDepartment,
} from "../api/departmentApi";

import { getEmployees } from "../api/employeeApi";

import {
  getErrorMessage,
  formatCurrency,
} from "../utils/formatters";

function Departments() {
  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const [error, setError] = useState("");
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState({
    name: "",
    description: "",
  });

  const loadData = async () => {
    setLoading(true);
    setError("");

    try {
      const [departmentData, employeeData] =
        await Promise.all([
          getDepartments(),
          getEmployees(),
        ]);

      setDepartments(departmentData);
      setEmployees(employeeData);

    } catch (err) {
      setError(getErrorMessage(err));

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();

    setSaving(true);
    setFormError("");
    setSuccess("");

    try {
      await createDepartment({
        name: form.name.trim(),
        description: form.description.trim(),
      });

      setForm({
        name: "",
        description: "",
      });

      setShowForm(false);
      setSuccess("Department created successfully.");

      await loadData();

    } catch (err) {
      setFormError(getErrorMessage(err));

    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="page">

      <div className="page-header">

        <div>
          <h1>Departments</h1>
          <p>Manage organizational departments</p>
        </div>

        <button
          className="primary-button"
          disabled={loading || saving}
          onClick={() => {
            setFormError("");
            setSuccess("");
            setForm({ name: "", description: "" });
            setShowForm(true);
          }}
        >
          <Plus size={20} />
          Add Department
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

      {loading ? (
        <div className="loading">
          Loading departments...
        </div>
      ) : (
        <div className="department-grid">

          {departments.map((department) => {
            const members = employees.filter(
              (employee) =>
                Number(employee.department_id) ===
                Number(department.id)
            );

            const payroll = members.reduce(
              (total, employee) =>
                total + Number(employee.salary),
              0
            );

            return (
              <div
                className="department-card"
                key={department.id}
              >

                <div className="department-icon">
                  <Building2 size={26} />
                </div>

                <h2>{department.name}</h2>

                <p>
                  {department.description ||
                    "No description provided."}
                </p>

                <div className="department-metrics">

                  <div>
                    <Users size={17} />
                    <span>
                      {members.length} Employees
                    </span>
                  </div>

                  <strong>
                    {formatCurrency(payroll)}
                  </strong>

                </div>

              </div>
            );
          })}

        </div>
      )}

      {!loading && !error && departments.length === 0 && (
        <div className="empty-state">
          <Building2 size={40} />
          <h3>No departments found</h3>
          <p>Create your first department.</p>
        </div>
      )}

      {showForm && (
        <div className="modal-overlay">

          <div
            className="modal small-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="department-form-title"
          >

            <div className="modal-header">

              <div>
                <h2 id="department-form-title">
                  Add Department
                </h2>

                <p>Create a new department.</p>
              </div>

              <button
                className="icon-button"
                onClick={() => setShowForm(false)}
                disabled={saving}
                aria-label="Close form"
              >
                <X size={22} />
              </button>

            </div>

            <form onSubmit={handleSubmit}>

              {formError && (
                <div className="error-message">
                  {formError}
                </div>
              )}

              <div className="form-group">

                <label htmlFor="department-name">
                  Department Name
                </label>

                <input
                  id="department-name"
                  value={form.name}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      name: event.target.value,
                    })
                  }
                  required
                />

              </div>

              <div className="form-group">

                <label htmlFor="department-description">
                  Description
                </label>

                <textarea
                  id="department-description"
                  rows={4}
                  value={form.description}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      description: event.target.value,
                    })
                  }
                />

              </div>

              <div className="modal-footer">

                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setShowForm(false)}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={saving}
                >
                  <Save size={18} />

                  {saving
                    ? "Saving..."
                    : "Save Department"}
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  );
}

export default Departments;