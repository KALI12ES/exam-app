import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Instruction() {
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes = 300 seconds
  const navigate = useNavigate();

  useEffect(() => {
    if (timeLeft <= 0) {
      navigate('/sections');
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft(t => t - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, navigate]);

  const startExamNow = () => {
    navigate('/sections');
  };

  // Format MM:SS
  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, '0');
  const seconds = String(timeLeft % 60).padStart(2, '0');

  return (
    <div className="max-w-xl mx-auto p-8 mt-10 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4 text-center">Exam Instructions</h2>
      <ul className="list-disc ml-6 text-gray-700 leading-relaxed">
        <li>Total 3 sections: General, Maths, Reasoning.</li>
        <li>Each section has 10 questions.</li>
        <li>Timer: 1 minute per question (total 30 minutes per section).</li>
        <li>You cannot return to a previous section once submitted.</li>
        <li>Answers will be autosaved and auto-forwarded if time runs out.</li>
      </ul>

      <p className="mt-6 text-center text-lg">
        Exam starts in: <span className="font-semibold">{minutes}:{seconds}</span>
      </p>

      <div className="mt-4 flex justify-center">
        <button
          onClick={startExamNow}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          Start Exam Now
        </button>
      </div>
    </div>
  );
}
