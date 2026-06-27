import { useState } from "react";
import Header from "../components/Header";
import ResumeUpload from "../components/ResumeUpload";
import RoleForm from "../components/RoleForm";
import LoadingSpinner from "../components/LoadingSpinner";
import ScoreCard from "../components/ScoreCard";
import ProfileCard from "../components/ProfileCard";
import QuestionCard from "../components/QuestionCard";
import SuggestionsPanel from "../components/SuggestionsPanel";
import {
  parsePdfResume,
  parseImageResume,
  generateInterviewQuestions
} from "../services/api";
import { normalizeInterviewResponse } from "../utils/formatResponse";

const Home = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    education: "",
    experienceLevel: "",
    jobRole: "",
    skills: "",
    projects: "",
    certifications: "",
    resumeText: ""
  });

  const onParseResume = async () => {
    if (!file) return;

    try {
      setLoading(true);
      setError("");

      const isPdf = file.type === "application/pdf";
      const response = isPdf
        ? await parsePdfResume(file)
        : await parseImageResume(file);

      const newForm = {
        ...formData,
        resumeText: response?.text || ""
      };

      // update form and automatically generate interview set
      setFormData(newForm);

      // auto-generate using parsed resume
      setResult(null);
      const genResp = await generateInterviewQuestions(newForm);
      const normalized = normalizeInterviewResponse(genResp);
      setResult(normalized);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to parse resume.");
    } finally {
      setLoading(false);
    }
  };

  const onGenerate = async () => {
    try {
      setLoading(true);
      setError("");
      setResult(null);

      const payload = {
        ...formData
      };

      const response = await generateInterviewQuestions(payload);
      const normalized = normalizeInterviewResponse(response);

      setResult(normalized);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to generate interview set.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page">
      <Header />

      <section className="hero-panel">
        <div className="hero-copy">
          <h2>Resume input to interview output in one flow</h2>
          <p>
            Extract resume text, detect your likely role, and generate interview
            questions with short, practice-ready answers.
          </p>
        </div>
      </section>

      <div className="layout">
        <ResumeUpload
          file={file}
          setFile={setFile}
          onParseResume={onParseResume}
          loading={loading}
        />

        <RoleForm
          formData={formData}
          setFormData={setFormData}
          onGenerate={onGenerate}
          loading={loading}
        />
      </div>

      {loading && <LoadingSpinner />}

      {error && <div className="error-box">{error}</div>}

      {result && (
        <section className="results">
          <ProfileCard profileType={result.profileType} experience={result.breakdown?.experience} />

          <section className="results-group">
            <div className="section-head">
              <h2>Interview Questions</h2>
              <p className="muted">
                Practice these answers aloud and replace generic parts with your real project details.
              </p>
            </div>
            <ScoreCard data={result} />
            <div className="questions-grid">
              {result.questions.map((item, index) => (
                <QuestionCard key={item.id || index} item={item} index={index} />
              ))}
            </div>
          </section>

          <SuggestionsPanel suggestions={result.suggestions} />
        </section>
      )}
    </main>
  );
};

export default Home;