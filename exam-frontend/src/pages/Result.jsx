import { useLocation, useParams, useNavigate } from "react-router-dom";

export default function Result() {
  const { section } = useParams();
  const { state } = useLocation();   // gets result passed via navigate
  const navigate = useNavigate();

  if (!state) {
    // If user visits directly, send to sections
    navigate('/sections');
    return null;
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-6 rounded shadow-md w-full max-w-md">
        <h2 className="text-xl font-bold text-center mb-4">
          {section.toUpperCase()} Section Result
        </h2>
        <div className="space-y-2 text-gray-700">
          <p><strong>Attempted:</strong> {state.attempted}</p>
          <p><strong>Correct:</strong> {state.correct}</p>
          <p><strong>Blank:</strong> {state.blank}</p>
          <p><strong>Percentage:</strong> {state.percentage.toFixed(2)}%</p>
        </div>
        <button
          className="mt-6 w-full bg-blue-500 text-white py-2 rounded"
          onClick={() => navigate('/sections')}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
