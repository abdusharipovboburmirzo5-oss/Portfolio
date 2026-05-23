'use client';

import { useEffect, useState } from 'react';
import { loadPortfolioData, savePortfolioData } from '@/lib/storage';
import { profile as defaultProfile, type ProfileData } from '@/data/profile';
import { projects as defaultProjects, type Project } from '@/data/projects';

const ADMIN_PASSWORD = 'admin123';

type AdminState = {
  password: string;
  authenticated: boolean;
  profile: ProfileData;
  projects: Project[];
  message: string;
};

export default function AdminPage() {
  const [state, setState] = useState<AdminState>({
    password: '',
    authenticated: false,
    profile: defaultProfile,
    projects: defaultProjects,
    message: '',
  });

  useEffect(() => {
    const stored = loadPortfolioData();
    if (stored) {
      setState((prev) => ({ ...prev, profile: stored.profile, projects: stored.projects }));
    }
  }, []);

  const updateProfile = (key: keyof ProfileData, value: string) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, [key]: value },
    }));
  };

  const updateProject = (index: number, key: keyof Project, value: string) => {
    setState((prev) => {
      const next = [...prev.projects];
      next[index] = { ...next[index], [key]: value };
      return { ...prev, projects: next };
    });
  };

  const addProject = () => {
    setState((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        {
          id: `${prev.projects.length + 1}`.padStart(2, '0'),
          title: 'New Project',
          description: 'Short description',
          role: 'Web App',
          tools: 'HTML, CSS, JavaScript',
          url: 'https://',
        },
      ],
    }));
  };

  const removeProject = (index: number) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.filter((_, indexToRemove) => indexToRemove !== index),
    }));
  };

  const handleSave = () => {
    savePortfolioData({ profile: state.profile, projects: state.projects });
    setState((prev) => ({ ...prev, message: 'Saved successfully.' }));
  };

  if (!state.authenticated) {
    return (
      <main className="page-shell admin-shell">
        <h1>Admin Panel</h1>
        <p>Enter the admin password to manage portfolio content.</p>
        <div className="form-card">
          <input
            type="password"
            placeholder="Admin password"
            value={state.password}
            onChange={(event) => setState((prev) => ({ ...prev, password: event.target.value }))}
          />
          <button
            className="button button-primary"
            onClick={() =>
              setState((prev) => ({
                ...prev,
                authenticated: prev.password === ADMIN_PASSWORD,
                message: prev.password === ADMIN_PASSWORD ? '' : 'Password is incorrect.',
              }))
            }
          >
            Sign in
          </button>
          {state.message && <p className="status-message">{state.message}</p>}
        </div>
      </main>
    );
  }

  return (
    <main className="page-shell admin-shell">
      <nav className="site-nav">
        <div className="nav-brand">Portfolio Admin</div>
        <div className="nav-links">
          <a href="/">Home</a>
        </div>
      </nav>

      <section className="section-block">
        <div className="section-heading">
          <span>Admin</span>
          <h2>Manage Portfolio</h2>
        </div>

        <div className="form-card">
          <h3>Profile Settings</h3>
          <label>
            Name
            <input
              value={state.profile.name}
              onChange={(event) => updateProfile('name', event.target.value)}
            />
          </label>
          <label>
            Title
            <input
              value={state.profile.title}
              onChange={(event) => updateProfile('title', event.target.value)}
            />
          </label>
          <label>
            About text
            <textarea
              rows={4}
              value={state.profile.about}
              onChange={(event) => updateProfile('about', event.target.value)}
            />
          </label>
          <label>
            Contact description
            <textarea
              rows={2}
              value={state.profile.contactDescription}
              onChange={(event) => updateProfile('contactDescription', event.target.value)}
            />
          </label>
          <div className="form-row">
            <label>
              Email
              <input
                value={state.profile.email}
                onChange={(event) => updateProfile('email', event.target.value)}
              />
            </label>
            <label>
              Phone
              <input
                value={state.profile.phone}
                onChange={(event) => updateProfile('phone', event.target.value)}
              />
            </label>
          </div>
        </div>

        <div className="form-card">
          <h3>Projects</h3>
          {state.projects.map((project, index) => (
            <div key={project.id} className="project-admin-row">
              <label>
                Project title
                <input
                  value={project.title}
                  onChange={(event) => updateProject(index, 'title', event.target.value)}
                />
              </label>
              <label>
                Role/Type
                <input
                  value={project.role}
                  onChange={(event) => updateProject(index, 'role', event.target.value)}
                />
              </label>
              <label>
                Tools
                <input
                  value={project.tools}
                  onChange={(event) => updateProject(index, 'tools', event.target.value)}
                />
              </label>
              <label>
                URL
                <input
                  value={project.url}
                  onChange={(event) => updateProject(index, 'url', event.target.value)}
                />
              </label>
              <button className="button button-secondary" onClick={() => removeProject(index)}>
                Remove
              </button>
            </div>
          ))}
          <button className="button button-primary" onClick={addProject}>
            Add Project
          </button>
        </div>

        <div className="form-actions">
          <button className="button button-primary" onClick={handleSave}>
            Save Changes
          </button>
          <button
            className="button button-secondary"
            onClick={() => {
              localStorage.removeItem('portfolio-data');
              setState((prev) => ({ ...prev, profile: defaultProfile, projects: defaultProjects, message: 'Reset to defaults.' }));
            }}
          >
            Reset Defaults
          </button>
        </div>
        {state.message && <p className="status-message">{state.message}</p>}
      </section>
    </main>
  );
}
