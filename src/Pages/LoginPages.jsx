import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("userData"));
    if (!storedUser) {
      alert("Wrong Email or Password");
      return;
    }

    if (email === storedUser.email && password === storedUser.password) {
      alert("Successfully Logged in!");
      localStorage.setItem("isLoggedIn", true);
      navigate("/home");
    } else {
      alert("Wrong Email or Password");
    }
  };

  return (
    <div className="flex flex-col justify-center items-center h-screen space-y-10 text-white">
      <div className="bg-indigo-900 text-center rounded-2xl py-10 px-10">
        <h2 className="mb-5">Login</h2>
        <hr className="border-t border-gray-300" />

        <form
          className="flex flex-col justify-center items-center space-y-3 p-5"
          onSubmit={handleLogin}
        >
          <label>Email</label>
          <input
            className="bg-white text-indigo-950 rounded-2xl px-2 py-1"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Password</label>
          <input
            className="bg-white text-indigo-950 rounded-2xl px-2 py-1"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="border py-1 px-4 border-white rounded-2xl hover:bg-white hover:text-indigo-950"
          >
            Login
          </button>

          <p>
            Don’t have an account?{" "}
            <Link to="/register" className="underline text-indigo-300">
              Register here
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
