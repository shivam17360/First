import { useState } from "react";
import { getSkillGapAnalysis } from "../utils/puterApi";

export default function SkillGapAnalysis() {
  const [job, setJob] = useState("");
  const [skills, setSkills] = useState("");
  const [analysis, setAnalysis] = useState("");

  const handleAnalyze = async () => {
    const result = await getSkillGapAnalysis(job, skills);
    setAnalysis(result);
  };

  return (
    <div className="p-4 border rounded-lg shadow bg-white">
      <h2 className="text-xl font-bold mb-2">📊 Skill Gap Analysis</h2>
      <input
        placeholder="Target job (e.g., Data Scientist)"
        value={job}
        onChange={(e) => setJob(e.target.value)}
        className="border p-2 w-full mb-2"
      />
      <textarea
        placeholder="Enter your current skills..."
        value={skills}
        onChange={(e) => setSkills(e.target.value)}
        className="border p-2 w-full mb-2"
      />

      <button
        onClick={handleAnalyze}
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Analyze
      </button>

      {analysis && (
        <div className="mt-4 p-2 border rounded bg-gray-50 whitespace-pre-wrap">
          {analysis}
        </div>
      )}
    </div>
  );
}
