import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import servicesApi from "../../api/servicesApi";

function ServicesList() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await servicesApi.getAll();
      setServices(res.data || []);
    } catch (err) {
      console.error(err);
      setError("Failed to load services.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id) => {
    const ok = window.confirm("Delete this service?");
    if (!ok) return;
    try {
      await servicesApi.remove(id);
      setServices((prev) => prev.filter((s) => s._id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete service.");
    }
  };

  return (
    <div>
      <div className="top-actions">
        <h2>Services</h2>
        <Link to="/services/add">
          <button className="btn-primary">+ Add Service</button>
        </Link>
      </div>

      {error && <div className="error-message">{error}</div>}
      {loading ? (
        <p className="loading">Loading...</p>
      ) : services.length === 0 ? (
        <p className="empty-state">No services found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {services.map((s) => (
              <tr key={s._id}>
                <td>{s.title}</td>
                <td>{s.description}</td>
                <td>
                  <div className="table-actions">
                    <Link to={`/services/edit/${s._id}`} className="btn-link">
                      Edit
                    </Link>
                    <button
                      className="btn-danger"
                      onClick={() => handleDelete(s._id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ServicesList;
