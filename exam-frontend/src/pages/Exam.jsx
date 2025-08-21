import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Exam() {
  const { section } = useParams();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState("");
  const [timer, setTimer] = useState(60); // 60 seconds per question

  useEffect(() => {
    fetchQuestions();
  }, []);

  useEffect(() => {
    if (timer <= 0) {
      handleSaveAndNext();  // auto-save & next
    }
    const interval = setInterval(() => {
      setTimer((t) => t - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timer]);

  const fetchQuestions = async () => {
    try {
      const res = await api.get(`/questions/${section.toUpperCase()}`);
      setQuestions(res.data);
    } catch (err) {
      console.error("Error fetching questions", err);
    }
  };

  const handleSaveAndNext = async () => {
    const question = questions[currentIndex];
    try {
      await api.post("/exam/save-answer", {
        question_id: question.id,
        answer_given: selected || "",
        section: section.toUpperCase(),
      });
    } catch (err) {
      console.error("Error saving answer", err);
    }

    setSelected("");
    setTimer(60);

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((i) => i + 1);
    } else {
      // End of section
      alert("Section completed. Click submit to finalize.");
    }
  };

  const handleSubmitSection = async () => {
    const res = await api.post(`/exam/submit-section/${section.toUpperCase()}`);
    alert("Section submitted successfully!");
    navigate("/sections");
    try {
      await api.post(`/exam/submit-section/${section.toUpperCase()}`);
      alert("Section submitted. You can move to next section.");
      navigate("/sections");
    } catch (err) {
      console.error(err);
      alert("Error submitting section: maybe already submitted.");
    }
  };

  if (!questions.length) {
    return <div className="p-8 text-center">Loading...</div>;
  }

  const q = questions[currentIndex];

  return (
    <div className="p-6 max-w-xl mx-auto">
      <div className="flex justify-between mb-4">
        <h3 className="text-lg font-bold">{section} Section</h3>
        <span className="bg-gray-200 text-sm px-3 py-1 rounded">Time: {timer}s</span>
      </div>

      <div className="mb-4">
        <p className="font-semibold">
          Q{currentIndex + 1}. {q.question_text}
        </p>
        <div className="flex flex-col gap-2 mt-2">
          {["A", "B", "C", "D"].map((opt) => (
            <label key={opt} className="border p-2 rounded">
              <input
                type="radio"
                value={opt}
                checked={selected === opt}
                onChange={(e) => setSelected(e.target.value)}
                className="mr-2"
                name="option"
              />
              {q[`option_${opt.toLowerCase()}`]}
            </label>
          ))}
        </div>
      </div>

      <div className="flex justify-between mt-4">
        {currentIndex + 1 < questions.length ? (
          <button
            onClick={handleSaveAndNext}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Save & Next
          </button>
        ) : (
          <button
            onClick={handleSubmitSection}
            className="bg-green-500 text-white px-4 py-2 rounded"
          >
            Submit Section
          </button>
        )}
      </div>
    </div>
  );
}
