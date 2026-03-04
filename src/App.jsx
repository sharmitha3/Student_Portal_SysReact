import React, { useState } from "react";
import { NavLink, Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Course from "./pages/Course";
import CourseDetails from "./pages/CourseDetails";
import NotFound from "./pages/NotFound";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import MyCourses from "./pages/MyCourses";
import Admin from "./pages/Admin";
import AddCourse from "./pages/AddCourse";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Unauthorized from "./pages/Unauthorized";

function App() {
  const [role, setRole] = useState(null);

  return (
    <>
      <nav>
        <NavLink to="/">Home</NavLink> |{" "}
        <NavLink to="/about">About</NavLink> |{" "}
        <NavLink to="/courses">Courses</NavLink> |{" "}
        <NavLink to="/login">Login</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/courses" element={<Course />} />
        <Route path="/courses/:id" element={<CourseDetails />} />
        <Route path="/login" element={<Login setRole={setRole} />} />

        {/* Student Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute role={role} allowedRole="student">
              <Dashboard />
            </ProtectedRoute>
          }
        >
          <Route path="profile" element={<Profile />} />
          <Route path="mycourses" element={<MyCourses />} />
        </Route>

        {/* Admin Protected Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute role={role} allowedRole="admin">
              <Admin />
            </ProtectedRoute>
          }
        >
          <Route path="addcourse" element={<AddCourse />} />
        </Route>

        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;