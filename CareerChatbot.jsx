import { useState } from "react";
import { aiChat } from "../utils/puterApi";

export default function CareerChatbot() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const handleAsk = async () => {
    const response = await aiChat(
      `You are a career guidance assistant. Answer this question:\n${question}`
    );
    setAnswer(response);
  };

  return (
    <div className="p-4 border rounded-lg shadow bg-white">
      <h2 className="text-xl font-bold mb-2">🤖 Career Chatbot</h2>
      <textarea
        placeholder="Ask any career-related question..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        className="border p-2 w-full mb-2"
      />
      <button
        onClick={handleAsk}
        className="bg-indigo-600 text-white px-4 py-2 rounded"
      >
        Ask AI
      </button>

      {answer && (
        <div className="mt-4 p-2 border rounded bg-gray-50 whitespace-pre-wrap">
          {answer}
        </div>
      )}
    </div>
  );
}
