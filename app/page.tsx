import Link from 'next/link';
import ProjectCard from '@/components/ProjectCard';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';

export default function HomePage() {
  return (
    <main className="page-shell">
      <nav className="site-nav">
        <div className="nav-brand">
          <Link href="#home">Bobur Mirzo</Link>
        </div>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
          <Link href="/admin">Admin</Link>
        </div>
      </nav>

      <section id="home" className="hero-section">
        <div>
          <p className="eyebrow">Hello! I'm</p>
          <h1>{profile.name}</h1>
          <p className="hero-subtitle">{profile.title}</p>
          <div className="hero-actions">
            <a href={`mailto:${profile.email}`} className="button button-primary">
              Email Me
            </a>
            <a href={`tel:${profile.phone}`} className="button button-secondary">
              Call {profile.phone}
            </a>
          </div>
        </div>
      </section>

      <section id="about" className="section-block">
        <div className="section-heading">
          <span>About</span>
          <h2>About Me</h2>
        </div>
        <div className="grid-two">
          <div>
            <p>{profile.about}</p>
            <div className="info-grid">
              {profile.experience.map((item) => (
                <div key={item.title} className="info-card">
                  <h3>{item.title}</h3>
                  <p>{item.company}</p>
                  <span>{item.dates}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="skills-panel">
            <h3>What I Do</h3>
            <p>{profile.whatIDo}</p>
            <div className="skill-list">
              {profile.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="section-block section-alt">
        <div className="section-heading">
          <span>Work</span>
          <h2>Featured Projects</h2>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      <section id="contact" className="section-block">
        <div className="section-heading">
          <span>Contact</span>
          <h2>Get in Touch</h2>
        </div>
        <div className="contact-panel">
          <p>{profile.contactDescription}</p>
          <div className="contact-list">
            <div>
              <strong>Email</strong>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </div>
            <div>
              <strong>Phone</strong>
              <a href={`tel:${profile.phone}`}>{profile.phone}</a>
            </div>
            <div>
              <strong>Social</strong>
              <div className="social-row">
                {profile.socialLinks.map((item) => (
                  <a key={item.label} href={item.href} target="_blank" rel="noreferrer">
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <p>Designed and developed by {profile.name}</p>
      </footer>
    </main>
  );
}
