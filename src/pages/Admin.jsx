import { NavLink, Outlet } from "react-router-dom";

function Admin() {
  return (
    <>
      <h2>Admin Panel</h2>
      <nav>
        <NavLink to="addcourse">Add Course</NavLink>
      </nav>
      <Outlet />
    </>
  );
}

export default Admin;