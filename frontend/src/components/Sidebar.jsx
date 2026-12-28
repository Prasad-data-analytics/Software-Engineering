import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  Building2,
  Layers,
} from "lucide-react";

const navigation = [
  {
    name: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Employees",
    path: "/employees",
    icon: Users,
  },
  {
    name: "Departments",
    path: "/departments",
    icon: Building2,
  },
];

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="brand">
        <Layers size={30} />

        <div>
          <h2>Employee Hub</h2>
          <span>Management System</span>
        </div>
      </div>

      <div className="navigation-label">
        WORKSPACE
      </div>

      <nav className="navigation">

        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                isActive
                  ? "nav-link active"
                  : "nav-link"
              }
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}

      </nav>

      <div className="sidebar-footer">
        <p>Employee Hub</p>
        <span>Version 1.0.0</span>
      </div>

    </aside>
  );
}

export default Sidebar;