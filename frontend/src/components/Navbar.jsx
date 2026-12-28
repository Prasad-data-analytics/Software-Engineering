import { UserRound } from "lucide-react";

function Navbar() {
  const today = new Date().toLocaleDateString(
    "en-IN",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  return (
    <header className="navbar">

      <div>
        <h3>Employee Management System</h3>
        <p>{today}</p>
      </div>

      <div className="profile">

        <div className="profile-avatar">
          <UserRound size={20} />
        </div>

        <div className="profile-details">
          <strong>Admin</strong>
          <span>Administrator</span>
        </div>

      </div>

    </header>
  );
}

export default Navbar;