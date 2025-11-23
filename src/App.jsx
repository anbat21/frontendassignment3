import React from "react";
import { NavLink, Route, Routes } from "react-router-dom";
import UsersList from "./pages/users/UsersList";
import UserForm from "./pages/users/UserForm";
import ProjectsList from "./pages/projects/ProjectsList";
import ProjectForm from "./pages/projects/ProjectForm";
import ServicesList from "./pages/services/ServicesList";
import ServiceForm from "./pages/services/ServiceForm";
import ContactsList from "./pages/contacts/ContactsList";
import ContactForm from "./pages/contacts/ContactForm";

function App() {
  return (
    <div className="app-container">
      <header>
        <h1>Portfolio</h1>
        <nav>
          <NavLink
            to="/users"
            className={({ isActive }) => (isActive ? "active-link" : "")}
          >
            Users
          </NavLink>
          <NavLink
            to="/projects"
            className={({ isActive }) => (isActive ? "active-link" : "")}
          >
            Projects
          </NavLink>
          <NavLink
            to="/services"
            className={({ isActive }) => (isActive ? "active-link" : "")}
          >
            Services
          </NavLink>
          <NavLink
            to="/contacts"
            className={({ isActive }) => (isActive ? "active-link" : "")}
          >
            Contacts
          </NavLink>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<UsersList />} />

          <Route path="/users" element={<UsersList />} />
          <Route path="/users/add" element={<UserForm />} />
          <Route path="/users/edit/:id" element={<UserForm />} />

          <Route path="/projects" element={<ProjectsList />} />
          <Route path="/projects/add" element={<ProjectForm />} />
          <Route path="/projects/edit/:id" element={<ProjectForm />} />

          <Route path="/services" element={<ServicesList />} />
          <Route path="/services/add" element={<ServiceForm />} />
          <Route path="/services/edit/:id" element={<ServiceForm />} />

          <Route path="/contacts" element={<ContactsList />} />
          <Route path="/contacts/add" element={<ContactForm />} />
          <Route path="/contacts/edit/:id" element={<ContactForm />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
