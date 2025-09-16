import { useState } from "react";
import { getCareerRecommendations } from "../utils/puterApi";

export default function CareerRecommendations() {
  const [skills, setSkills] = useState("");
  const [interests, setInterests] = useState("");
  const [goals, setGoals] = useState("");
  const [recommendations, setRecommendations] = useState("");

  const handleRecommend = async () => {
    const recs = await getCareerRecommendations(skills, interests, goals);
    setRecommendations(recs);
  };

  return (
    <div className="p-4 border rounded-lg shadow bg-white">
      <h2 className="text-xl font-bold mb-2">🎯 Career Recommendations</h2>
      <textarea
        placeholder="Enter your skills..."
        value={skills}
        onChange={(e) => setSkills(e.target.value)}
        className="border p-2 w-full mb-2"
      />
      <textarea
        placeholder="Enter your interests..."
        value={interests}
        onChange={(e) => setInterests(e.target.value)}
        className="border p-2 w-full mb-2"
      />
      <textarea
        placeholder="Enter your goals..."
        value={goals}
        onChange={(e) => setGoals(e.target.value)}
        className="border p-2 w-full mb-2"
      />

      <button
        onClick={handleRecommend}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Get Recommendations
      </button>

      {recommendations && (
        <div className="mt-4 p-2 border rounded bg-gray-50 whitespace-pre-wrap">
          {recommendations}
        </div>
      )}
    </div>
  );
}
