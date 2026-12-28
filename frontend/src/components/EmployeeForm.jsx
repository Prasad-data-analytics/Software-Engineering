import { useState } from "react";
import { X, Save } from "lucide-react";

function EmployeeForm({
  employee,
  departments,
  onSubmit,
  onClose,
  saving,
  error,
}) {
  const [form, setForm] = useState({
    name: employee?.name ?? "",
    email: employee?.email ?? "",
    job_title: employee?.job_title ?? "",
    salary: employee?.salary ?? "",
    department_id: employee?.department_id ?? "",
    joining_date: employee?.joining_date ?? "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    onSubmit({
      name: form.name.trim(),
      email: form.email.trim(),
      job_title: form.job_title.trim(),
      salary: Number(form.salary),
      department_id: Number(form.department_id),
      joining_date: form.joining_date,
    });
  };

  return (
    <div className="modal-overlay">

      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="employee-form-title"
      >

        <div className="modal-header">

          <div>
            <h2 id="employee-form-title">
              {employee ? "Edit Employee" : "Add Employee"}
            </h2>

            <p>Enter employee information below.</p>
          </div>

          <button
            type="button"
            className="icon-button"
            onClick={onClose}
            disabled={saving}
            aria-label="Close form"
          >
            <X size={22} />
          </button>

        </div>

        <form onSubmit={handleSubmit}>

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <div className="form-grid">

            <div className="form-group">
              <label htmlFor="name">Full Name</label>

              <input
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter full name"
                minLength={2}
                maxLength={100}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>

              <input
                id="email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="employee@company.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="job_title">Job Title</label>

              <input
                id="job_title"
                name="job_title"
                value={form.job_title}
                onChange={handleChange}
                placeholder="Data Analyst"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="salary">
                Monthly Salary (INR)
              </label>

              <input
                id="salary"
                type="number"
                name="salary"
                min="0.01"
                step="0.01"
                value={form.salary}
                onChange={handleChange}
                placeholder="75000"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="department_id">
                Department
              </label>

              <select
                id="department_id"
                name="department_id"
                value={form.department_id}
                onChange={handleChange}
                required
              >
                <option value="">
                  Select department
                </option>

                {departments.map((department) => (
                  <option
                    key={department.id}
                    value={department.id}
                  >
                    {department.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="joining_date">
                Joining Date
              </label>

              <input
                id="joining_date"
                type="date"
                name="joining_date"
                value={form.joining_date}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <div className="modal-footer">

            <button
              type="button"
              className="secondary-button"
              onClick={onClose}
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
                : employee
                  ? "Update Employee"
                  : "Save Employee"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default EmployeeForm;