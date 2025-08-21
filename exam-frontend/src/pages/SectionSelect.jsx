import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function SectionSelect() {
  const navigate = useNavigate();
  const sections = ["GENERAL", "MATHS", "REASONING"];
  const [completed, setCompleted] = useState([]);

  useEffect(() => {
    fetchCompleted();
  }, []);

  const fetchCompleted = async () => {
    try {
      const res = await api.get("/exam/completed-sections");
      setCompleted(res.data.completed);
    } catch (err) {
      console.error("Error fetching completed sections");
    }
  };

  // Check lock logic
  const isDisabled = (section, index) => {
    // First section never disabled
    if (index === 0) return false;
    // Previous section must be completed
    const prevSection = sections[index - 1];
    return !completed.includes(prevSection);
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <h1 className="text-2xl mb-6 font-bold">Choose a Section</h1>
      <div className="flex flex-col gap-4">
        {sections.map((sec, index) => (
          <button
            key={sec}
            onClick={() => navigate(`/exam/${sec.toLowerCase()}`)}
            disabled={isDisabled(sec, index)}
            className={`
              px-6 py-3 rounded text-white 
              ${isDisabled(sec, index) ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-500'}
            `}
          >
            {sec}
          </button>
        ))}
      </div>
    </div>
  );
}
