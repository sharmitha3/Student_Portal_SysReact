import { useNavigate } from "react-router-dom";

function Login({ setRole }) {
  const navigate = useNavigate();

  const handleLogin = (selectedRole) => {
    setRole(selectedRole);
    if (selectedRole === "student") navigate("/dashboard");
    else navigate("/admin");
  };

  return (
    <>
      <h2>Login</h2>
      <button onClick={() => handleLogin("student")}>Login as Student</button>
      <button onClick={() => handleLogin("admin")}>Login as Admin</button>
    </>
  );
}

export default Login;