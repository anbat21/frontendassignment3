import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import servicesApi from "../../api/servicesApi";

function ServiceForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: ""
  });
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(!!id);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchService = async () => {
      if (!id) return;
      try {
        setInitialLoading(true);
        const res = await servicesApi.getById(id);
        const data = res.data || {};
        setFormData({
          title: data.title || "",
          description: data.description || ""
        });
      } catch (err) {
        console.error(err);
        setError("Failed to load service.");
      } finally {
        setInitialLoading(false);
      }
    };

    fetchService();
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
      if (id) {
        await servicesApi.update(id, formData);
      } else {
        await servicesApi.create(formData);
      }
      navigate("/services");
    } catch (err) {
      console.error(err);
      setError("Failed to save service.");
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return <p className="loading">Loading...</p>;
  }

  return (
    <div>
      <h2>{id ? "Edit Service" : "Add Service"}</h2>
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
            onClick={() => navigate("/services")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default ServiceForm;
