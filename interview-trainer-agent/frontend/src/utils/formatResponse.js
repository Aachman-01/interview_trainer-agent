export const normalizeInterviewResponse = (payload) => {
  const raw = payload?.data ?? payload ?? {};

  const profileType =
    raw.profileType ||
    raw.profile ||
    raw.role ||
    raw.jobRole ||
    "Candidate";

  const score =
    raw.score ||
    raw.resumeScore ||
    raw.matchScore ||
    0;

  const breakdown = raw.breakdown || {};

  const questions = Array.isArray(raw.questions)
    ? raw.questions.map((item, index) => {
        if (typeof item === "string") {
          return {
            id: index + 1,
            question: item,
            answer: ""
          };
        }

        return {
          id: item.id || index + 1,
          question: item.question || `Question ${index + 1}`,
          answer: item.answer || ""
        };
      })
    : [];

  const suggestions = Array.isArray(raw.suggestions)
    ? raw.suggestions
    : [];

  return {
    profileType,
    score,
    breakdown,
    questions,
    suggestions
  };
};