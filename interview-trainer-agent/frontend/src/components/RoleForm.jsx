const RoleForm = ({ formData, setFormData, onGenerate, loading }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <section className="card">
      <h2>Candidate Details</h2>

      <div className="form-grid">
        <div>
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your name"
          />
        </div>

        <div>
          <label htmlFor="jobRole">Role</label>
          <input
            id="jobRole"
            type="text"
            name="jobRole"
            value={formData.jobRole}
            onChange={handleChange}
            placeholder="Frontend Developer"
          />
        </div>

        <div>
          <label htmlFor="experienceLevel">Experience Level</label>
          <input
            id="experienceLevel"
            type="text"
            name="experienceLevel"
            value={formData.experienceLevel}
            onChange={handleChange}
            placeholder="Fresher"
          />
        </div>

        <div>
          <label htmlFor="location">Location</label>
          <input
            id="location"
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Kaimganj, Uttar Pradesh"
          />
        </div>
      </div>

      <div className="form-grid">
        <div>
          <label htmlFor="education">Education</label>
          <input
            id="education"
            type="text"
            name="education"
            value={formData.education}
            onChange={handleChange}
            placeholder="College student"
          />
        </div>

        <div>
          <label htmlFor="certifications">Certifications</label>
          <input
            id="certifications"
            type="text"
            name="certifications"
            value={formData.certifications}
            onChange={handleChange}
            placeholder="Not provided"
          />
        </div>
      </div>

      <div>
        <label htmlFor="skills">Skills</label>
        <input
          id="skills"
          type="text"
          name="skills"
          value={formData.skills}
          onChange={handleChange}
          placeholder="React, JavaScript, Node.js, API integration, HTML, CSS"
        />
      </div>

      <div>
        <label htmlFor="projects">Projects</label>
        <input
          id="projects"
          type="text"
          name="projects"
          value={formData.projects}
          onChange={handleChange}
          placeholder="Skin disease detection app, invoice reader project"
        />
      </div>

      <div>
        <label htmlFor="resumeText">Resume Text</label>
        <textarea
          id="resumeText"
          name="resumeText"
          value={formData.resumeText}
          onChange={handleChange}
          rows="10"
          placeholder="Paste extracted resume text here or type a short profile summary..."
        />
      </div>

      <button className="primary-btn" onClick={onGenerate} disabled={loading}>
        {loading ? "Generating..." : "Generate Interview Set"}
      </button>
    </section>
  );
};

export default RoleForm;