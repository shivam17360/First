import CareerRecommendations from "./components/CareerRecommendations";
import SkillGapAnalysis from "./components/SkillGapAnalysis";
import ResumeTips from "./components/ResumeTips";
import CareerChatbot from "./components/CareerChatbot";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6 space-y-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        🎓 AI-Powered Career Guidance
      </h1>

      <div className="grid gap-6 md:grid-cols-2">
        <CareerRecommendations />
        <SkillGapAnalysis />
        <ResumeTips />
        <CareerChatbot />
      </div>
    </div>
  );
}
