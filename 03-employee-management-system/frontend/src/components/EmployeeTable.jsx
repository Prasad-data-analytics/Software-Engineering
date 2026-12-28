import { Pencil, Trash2, Users } from "lucide-react";

import {
  formatCurrency,
  formatDate,
  getInitials,
} from "../utils/formatters";

function EmployeeTable({
  employees,
  departments,
  onEdit,
  onDelete,
  busy,
}) {
  if (employees.length === 0) {
    return (
      <div className="empty-state">
        <Users size={42} />
        <h3>No employees found</h3>
        <p>Add an employee or change your filters.</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">

      <table className="employee-table">

        <thead>
          <tr>
            <th>Employee</th>
            <th>Job Title</th>
            <th>Department</th>
            <th>Salary</th>
            <th>Joining Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {employees.map((employee) => {
            const departmentName =
              employee.department?.name ??
              departments.find(
                (department) =>
                  Number(department.id) ===
                  Number(employee.department_id)
              )?.name ??
              "Unassigned";

            return (
              <tr key={employee.id}>

                <td>
                  <div className="employee-info">

                    <div className="employee-avatar">
                      {getInitials(employee.name)}
                    </div>

                    <div>
                      <strong>{employee.name}</strong>
                      <span>{employee.email}</span>
                    </div>

                  </div>
                </td>

                <td>{employee.job_title}</td>

                <td>
                  <span className="department-tag">
                    {departmentName}
                  </span>
                </td>

                <td>
                  {formatCurrency(employee.salary)}
                </td>

                <td>
                  {formatDate(employee.joining_date)}
                </td>

                <td>
                  <div className="table-actions">

                    <button
                      className="action-button edit"
                      onClick={() => onEdit(employee)}
                      disabled={busy}
                      aria-label={`Edit ${employee.name}`}
                      title="Edit employee"
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      className="action-button delete"
                      onClick={() => onDelete(employee)}
                      disabled={busy}
                      aria-label={`Delete ${employee.name}`}
                      title="Delete employee"
                    >
                      <Trash2 size={17} />
                    </button>

                  </div>
                </td>

              </tr>
            );
          })}

        </tbody>

      </table>

    </div>
  );
}

export default EmployeeTable;