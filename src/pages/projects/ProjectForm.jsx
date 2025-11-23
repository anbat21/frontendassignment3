import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import projectsApi from "../../api/projectsApi";

function ProjectForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    completion: "",
    description: ""
  });
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(!!id);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProject = async () => {
      if (!id) return;
      try {
        setInitialLoading(true);
        const res = await projectsApi.getById(id);
        const data = res.data || {};
        const completion = data.completion
          ? data.completion.slice(0, 10)
          : "";
        setFormData({
          title: data.title || "",
          completion,
          description: data.description || ""
        });
      } catch (err) {
        console.error(err);
        setError("Failed to load project.");
      } finally {
        setInitialLoading(false);
      }
    };

    fetchProject();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError("");
      const payload = {
        ...formData,
        completion: formData.completion
      };
      if (id) {
        await projectsApi.update(id, payload);
      } else {
        await projectsApi.create(payload);
      }
      navigate("/projects");
    } catch (err) {
      console.error(err);
      setError("Failed to save project.");
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return <p className="loading">Loading...</p>;
  }

  return (
    <div>
      <h2>{id ? "Edit Project" : "Add Project"}</h2>
      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="completion">Completion Date</label>
          <input
            id="completion"
            name="completion"
            type="date"
            value={formData.completion}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            rows={3}
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? "Saving..." : "Save"}
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => navigate("/projects")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default ProjectForm;
