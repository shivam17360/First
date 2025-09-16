import { useState } from "react";
import { getResumeTips } from "../utils/puterApi";

export default function ResumeTips() {
  const [resume, setResume] = useState("");
  const [tips, setTips] = useState("");

  const handleTips = async () => {
    const result = await getResumeTips(resume);
    setTips(result);
  };

  return (
    <div className="p-4 border rounded-lg shadow bg-white">
      <h2 className="text-xl font-bold mb-2">📄 Resume Tips</h2>
      <textarea
        placeholder="Paste your resume text here..."
        value={resume}
        onChange={(e) => setResume(e.target.value)}
        className="border p-2 w-full mb-2"
      />

      <button
        onClick={handleTips}
        className="bg-purple-600 text-white px-4 py-2 rounded"
      >
        Get Tips
      </button>

      {tips && (
        <div className="mt-4 p-2 border rounded bg-gray-50 whitespace-pre-wrap">
          {tips}
        </div>
      )}
    </div>
  );
}
