import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col justify-center items-center h-screen space-y-3 ">
      <h1 className="text-3xl font-bold">Hello Visitor</h1>
      <h3 className="text-gray-600">Here you can practice how to login</h3>
      <button
        onClick={() => navigate("/register")}
        className="bg-indigo-950 rounded-2xl py-2 px-4 text-white hover:bg-blue-600 "
      >
        Get Started
      </button>
    </div>
  );
}
