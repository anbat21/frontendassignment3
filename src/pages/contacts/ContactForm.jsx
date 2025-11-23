import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import contactsApi from "../../api/contactsApi";

function ContactForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: ""
  });
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(!!id);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchContact = async () => {
      if (!id) return;
      try {
        setInitialLoading(true);
        const res = await contactsApi.getById(id);
        const data = res.data || {};
        setFormData({
          firstname: data.firstname || "",
          lastname: data.lastname || "",
          email: data.email || ""
        });
      } catch (err) {
        console.error(err);
        setError("Failed to load contact.");
      } finally {
        setInitialLoading(false);
      }
    };

    fetchContact();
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
        await contactsApi.update(id, formData);
      } else {
        await contactsApi.create(formData);
      }
      navigate("/contacts");
    } catch (err) {
      console.error(err);
      setError("Failed to save contact.");
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return <p className="loading">Loading...</p>;
  }

  return (
    <div>
      <h2>{id ? "Edit Contact" : "Add Contact"}</h2>
      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="firstname">First name</label>
          <input
            id="firstname"
            name="firstname"
            value={formData.firstname}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="lastname">Last name</label>
          <input
            id="lastname"
            name="lastname"
            value={formData.lastname}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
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
            onClick={() => navigate("/contacts")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default ContactForm;
