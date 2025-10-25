import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    const newUser = { email, password };
    localStorage.setItem("userData", JSON.stringify(newUser));

    console.log("email:", email);
    console.log("password:", password);

    alert("Registered! Please Login");
    navigate("/login");
  };
  return (
    <div className="flex text-white bg-white flex-col justify-center items-center h-screen ">
      <div className="bg-indigo-900 space-y-5 rounded-2xl py-10 px-10">
        <h1 className="text-center">Register</h1>
        <hr className="border-t border-gray-300 " />

        <form
          className="flex text-center flex-col space-y-3"
          onSubmit={handleSubmit}
        >
          <label>Email</label>
          <input
            className="bg-white rounded-2xl text-indigo-900 px-2 py-1"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <label>Password</label>
          <input
            className="bg-white rounded-2xl  text-indigo-900 px-2 py-1"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <div className="flex justify-center">
            <button
              type="submit"
              className="border rounded-2xl px-4 py-1 mt-1 hover:bg-white hover:text-indigo-900 "
            >
              Register
            </button>
          </div>
          <p>
            already have an account?{" "}
            <a
              className="text-indigo-300 underline hover:text-white"
              href="/login"
            >
              login here
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
