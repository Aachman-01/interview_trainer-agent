export const buildInterviewPrompt = ({
  name = "Candidate",
  role = "General Candidate",
  experienceLevel = "Fresher",
  skills = [],
  projects = [],
  education = "",
  certifications = "",
  resumeText = ""
}) => {
  return `
You are an Interview Trainer Agent powered by IBM Granite.

Your task is to generate realistic interview preparation content based only on the candidate data provided below.

CANDIDATE DETAILS:
Name: ${name}
Role: ${role}
Experience Level: ${experienceLevel}
Education: ${education || "Not provided"}
Skills: ${skills.length ? skills.join(", ") : "Not provided"}
Projects: ${projects.length ? projects.join(", ") : "Not provided"}
Certifications: ${certifications || "Not provided"}
Resume Text: ${resumeText || "Not provided"}

STRICT RULES:
1. Use only the information given in the candidate details.
2. Do not invent tools, certifications, companies, internships, or achievements.
3. Make answers sound natural, simple, and student-friendly.
4. Generate exactly 5 interview questions.
5. Each question must be one line only.
6. Each answer must be 2 to 3 short lines only.
7. Questions should cover technical, project, behavioral, and HR areas relevant to the role.
8. Add exactly 3 short resume or role-fit suggestions.
9. Add a profileType field.
10. Add a resumeScore field out of 100.
11. Add a breakdown object with these keys only:
   - keywordMatch
   - projectClarity
   - communication
   - roleFit
   - readiness
12. Return valid JSON only. No markdown, no bullets outside JSON, no explanation.

JSON FORMAT:
{
  "profileType": "Frontend Developer",
  "resumeScore": 78,
  "breakdown": {
    "keywordMatch": 20,
    "projectClarity": 18,
    "communication": 15,
    "roleFit": 15,
    "readiness": 10
  },
  "questions": [
    {
      "question": "string",
      "answer": "string"
    }
  ],
  "suggestions": [
    "string",
    "string",
    "string"
  ]
}
`.trim();
};