import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    try {
      const res = await api.get("/admin/results");
      setResults(res.data);
    } catch (err) {
      setError("You are not authorized to view this page.");
    }
  };

  if (error) {
    return (
      <div className="p-8 text-center">
        <h1 className="text-red-500">{error}</h1>
        <button
          className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
          onClick={() => navigate("/login")}
        >
          Go to Login
        </button>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-center">Admin Dashboard</h1>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Username</th>
            <th className="p-2 border">Section</th>
            <th className="p-2 border">Attempted</th>
            <th className="p-2 border">Correct</th>
            <th className="p-2 border">Blank</th>
            <th className="p-2 border">%</th>
          </tr>
        </thead>
        <tbody>
          {results.map((r, index) => (
            <tr key={index} className="border-t">
              <td className="p-2 border">{r.username}</td>
              <td className="p-2 border">{r.section}</td>
              <td className="p-2 border">{r.attempted}</td>
              <td className="p-2 border">{r.correct}</td>
              <td className="p-2 border">{r.blank}</td>
              <td className="p-2 border">{r.percentage.toFixed(1)}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
