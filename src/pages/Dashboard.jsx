import { NavLink, Outlet } from "react-router-dom";

function Dashboard() {
  return (
    <>
      <h2>DASHBOARD</h2>
      <nav>
        <NavLink to="profile">Profile</NavLink> |{" "}
        <NavLink to="mycourses">My Courses</NavLink>
      </nav>
      <Outlet />
    </>
  );
}

export default Dashboard;