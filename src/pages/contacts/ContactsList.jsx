import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import contactsApi from "../../api/contactsApi";

function ContactsList() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await contactsApi.getAll();
      setContacts(res.data || []);
    } catch (err) {
      console.error(err);
      setError("Failed to load contacts.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id) => {
    const ok = window.confirm("Delete this contact?");
    if (!ok) return;
    try {
      await contactsApi.remove(id);
      setContacts((prev) => prev.filter((c) => c._id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete contact.");
    }
  };

  return (
    <div>
      <div className="top-actions">
        <h2>Contacts</h2>
        <Link to="/contacts/add">
          <button className="btn-primary">+ Add Contact</button>
        </Link>
      </div>

      {error && <div className="error-message">{error}</div>}
      {loading ? (
        <p className="loading">Loading...</p>
      ) : contacts.length === 0 ? (
        <p className="empty-state">No contacts found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>First name</th>
              <th>Last name</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((c) => (
              <tr key={c._id}>
                <td>{c.firstname}</td>
                <td>{c.lastname}</td>
                <td>{c.email}</td>
                <td>
                  <div className="table-actions">
                    <Link to={`/contacts/edit/${c._id}`} className="btn-link">
                      Edit
                    </Link>
                    <button
                      className="btn-danger"
                      onClick={() => handleDelete(c._id)}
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

export default ContactsList;
