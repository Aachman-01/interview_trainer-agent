import { buildInterviewPrompt } from "../services/promptBuilderService.js";
import { generateInterviewContent } from "../services/llamaService.js";

export const generateInterview = async (req, res, next) => {
  try {
    const {
      name,
      location,
      education,
      experienceLevel,
      jobRole,
      skills,
      projects,
      certifications,
      resumeText
    } = req.body;

    // Ensure we pass the candidate role as `role` (prompt builder expects `role`)
    const prompt = buildInterviewPrompt({
      name,
      location,
      education,
      experienceLevel,
      role: jobRole,
      skills,
      projects,
      certifications,
      resumeText
    });

    const output = await generateInterviewContent(prompt);

    return res.status(200).json({
      success: true,
      output
    });
  } catch (error) {
    next(error);
  }
};