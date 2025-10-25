import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const handleNavigate = () => {
    window.location.href = "https://github.com/gabfalse";
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen text-center space-y-3">
      <h1 className="text-3xl font-bold">
        Awesome! You’re Logged In Successfully.
      </h1>
      <h3 className="text-lg text-gray-600">
        Want to explore more cool stuff? Check it out below.
      </h3>
      <div className="bg-indigo-950 rounded-3xl hover:bg-blue-600">
        <button
          className="font-bold text-white py-2 px-4"
          onClick={handleNavigate}
        >
          Visit My GitHub
        </button>
      </div>
      <h5 className="mt-10">With appreciation, Gabriel</h5>
    </div>
  );
}
