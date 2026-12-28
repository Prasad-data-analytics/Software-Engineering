import { useEffect, useState } from "react";


import {
  Users,
  Building2,
  Wallet,
  TrendingUp,
  RefreshCw,
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import StatCard from "../components/StatCard";

import { getEmployees } from "../api/employeeApi";
import { getDepartments } from "../api/departmentApi";

import {
  formatCurrency,
  getErrorMessage,
} from "../utils/formatters";

const COLORS = [
  "#2563eb",
  "#10b981",
  "#8b5cf6",
  "#f59e0b",
  "#ef4444",
  "#06b6d4",
];

function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  const totalEmployees = employees.length;

  const totalPayroll = employees.reduce(
    (total, employee) =>
      total + Number(employee.salary),
    0
  );

  const averageSalary =
    totalEmployees > 0
      ? totalPayroll / totalEmployees
      : 0;

  const departmentStats = departments.map(
    (department) => {
      const members = employees.filter(
        (employee) =>
          Number(employee.department_id) ===
          Number(department.id)
      );

      return {
        name: department.name,
        employees: members.length,
        payroll: members.reduce(
          (total, employee) =>
            total + Number(employee.salary),
          0
        ),
      };
    }
  );

  const pieData = departmentStats.filter(
    (department) => department.employees > 0
  );

  return (
    <div className="page">

      <div className="page-header">

        <div>
          <h1>Dashboard</h1>
          <p>Workforce overview and analytics</p>
        </div>

        <button
          className="secondary-button"
          onClick={loadData}
          disabled={loading}
        >
          <RefreshCw size={17} />
          Refresh
        </button>

      </div>

      {loading ? (
        <div className="loading">
          Loading dashboard...
        </div>
      ) : error ? (
        <div className="error-message">
          {error}
        </div>
      ) : (
        <>

          <div className="stats-grid">

            <StatCard
              title="Total Employees"
              value={totalEmployees}
              icon={Users}
              color="blue"
              description="Employee records"
            />

            <StatCard
              title="Departments"
              value={departments.length}
              icon={Building2}
              color="purple"
              description="Business departments"
            />

            <StatCard
              title="Monthly Payroll"
              value={formatCurrency(totalPayroll)}
              icon={Wallet}
              color="green"
              description="Total monthly salary"
            />

            <StatCard
              title="Average Salary"
              value={formatCurrency(averageSalary)}
              icon={TrendingUp}
              color="orange"
              description="Average per employee"
            />

          </div>

          <div className="charts-grid">

            <div className="panel">

              <div className="panel-heading">
                <h3>Employees by Department</h3>
                <p>Department-wise headcount</p>
              </div>

              <ResponsiveContainer
                width="100%"
                height={300}
              >
                <BarChart data={departmentStats}>

                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                  />

                  <XAxis
                    dataKey="name"
                    fontSize={12}
                  />

                  <YAxis allowDecimals={false} />

                  <Tooltip />

                  <Bar
                    dataKey="employees"
                    name="Employees"
                    fill="#2563eb"
                    radius={[5, 5, 0, 0]}
                  />

                </BarChart>
              </ResponsiveContainer>

            </div>

            <div className="panel">

              <div className="panel-heading">
                <h3>Workforce Distribution</h3>
                <p>Employee share by department</p>
              </div>

              {pieData.length === 0 ? (
                <div className="empty-state">
                  No employee data available.
                </div>
              ) : (
                <ResponsiveContainer
                  width="100%"
                  height={300}
                >
                  <PieChart>

                    <Pie
                      data={pieData}
                      dataKey="employees"
                      nameKey="name"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={3}
                    >
                      {pieData.map((item, index) => (
                        <Cell
                          key={item.name}
                          fill={
                            COLORS[index % COLORS.length]
                          }
                        />
                      ))}
                    </Pie>

                    <Tooltip />
                    <Legend />

                  </PieChart>
                </ResponsiveContainer>
              )}

            </div>

          </div>

          <div className="panel">

            <div className="panel-heading">
              <h3>Payroll by Department</h3>
              <p>Monthly salary expenditure</p>
            </div>

            <ResponsiveContainer
              width="100%"
              height={320}
            >
              <BarChart data={departmentStats}>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                />

                <XAxis
                  dataKey="name"
                  fontSize={12}
                />

                <YAxis
                  width={85}
                  tickFormatter={formatCurrency}
                />

                <Tooltip
                  formatter={(value) =>
                    formatCurrency(value)
                  }
                />

                <Bar
                  dataKey="payroll"
                  name="Payroll"
                  fill="#10b981"
                  radius={[5, 5, 0, 0]}
                />

              </BarChart>
            </ResponsiveContainer>

          </div>

        </>
      )}

    </div>
  );
}

export default Dashboard;