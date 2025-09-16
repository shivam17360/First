function ensurePuter() {
  if (typeof window === "undefined" || !window.puter || !window.puter.ai) {
    throw new Error(
      "Puter.js not loaded. Add <script src='https://js.puter.com/v2/'></script> in index.html"
    );
  }
  return window.puter;
}

export async function aiChat(prompt) {
  const puter = ensurePuter();
  try {
    const response = await puter.ai.chat(prompt, { anonymous: true });
    return response;
  } catch (err) {
    console.error("AI chat error:", err);
    return "⚠️ Sorry, AI is unavailable right now.";
  }
}

export async function getCareerRecommendations(skills, interests, goals) {
  const prompt = `
You are a career guidance expert. 
Suggest 3-5 career paths for a person with these attributes:

Skills: ${skills}
Interests: ${interests}
Goals: ${goals}

Provide answers as a short list.
  `;
  return await aiChat(prompt);
}

export async function getSkillGapAnalysis(job, currentSkills) {
  const prompt = `
Job Target: ${job}
Current Skills: ${currentSkills}

Identify missing skills required for this job, 
and suggest learning resources (short list).
  `;
  return await aiChat(prompt);
}

export async function getResumeTips(resumeText) {
  const prompt = `
Here is a student's resume:
${resumeText}

Suggest improvements in bullet points. 
  `;
  return await aiChat(prompt);
}
