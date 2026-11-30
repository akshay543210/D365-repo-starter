import { ArrowDown, ArrowRight, Box, Code2, GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";
import { modules } from "../catalog";
import { Globe } from "../components/Globe";
import { ActionLink, Brand, ThemeButton } from "../components/ui";

const pathways = [
  {
    icon: Box,
    title: "See how it works",
    text: "Trace what happens behind a CRM form.",
    path: "/visual-lab",
  },
  {
    icon: Code2,
    title: "Practice by building",
    text: "Develop JavaScript skills for Dynamics 365.",
    path: "/js-studio",
  },
  {
    icon: GraduationCap,
    title: "Prepare for interviews",
    text: "Practice explaining the concepts you use.",
    path: "/interview",
  },
];

export type ThemeControl = { light: boolean; toggle: () => void };

export function Landing({ theme }: { theme: ThemeControl }) {
  return (
    <div className="landing">
      <header className="landing-header">
        <div className="site-width header-content">
          <Brand />
          <nav aria-label="Main navigation" className="landing-nav">
            <a href="#modules">Modules</a>
            <Link to="/dashboard">Dashboard</Link>
          </nav>
          <div className="header-actions">
            <ThemeButton {...theme} />
            <ActionLink to="/dashboard" secondary>
              Open workspace
            </ActionLink>
          </div>
        </div>
      </header>
      <main id="main-content" tabIndex={-1}>
        <section className="site-width hero" aria-labelledby="hero-title">
          <div className="hero-content">
            <span className="hero-label">
              <span className="status-dot" /> THE DYNAMICS 365 LEARNING SPACE
            </span>
            <h1 id="hero-title">
              Learn. Visualize.
              <br />
              <em>Build. Master.</em>
            </h1>
            <p className="hero-description">
              Explore Dynamics 365 and Power Platform by seeing how the pieces
              fit, writing code, and practicing for your next role.
            </p>
            <div className="hero-actions">
              <ActionLink to="/dashboard">Start learning</ActionLink>
              <a className="button button-secondary" href="#modules">
                Explore modules <ArrowDown size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
          <Globe />
        </section>
        <section className="site-width pathways" aria-label="Ways to learn">
          {pathways.map(({ icon: Icon, title, text, path }) => (
            <Link to={path} className="pathway" key={path}>
              <span className="feature-icon">
                <Icon size={21} aria-hidden="true" />
              </span>
              <span>
                <strong>{title}</strong>
                <small>{text}</small>
              </span>
              <ArrowRight
                className="pathway-arrow"
                size={17}
                aria-hidden="true"
              />
            </Link>
          ))}
        </section>
        <section
          className="site-width module-section"
          id="modules"
          aria-labelledby="modules-title"
        >
          <div className="section-heading">
            <h2 id="modules-title">Explore the workspace</h2>
            <p>
              Find the right workspace for what you want to learn, practice, or
              review.
            </p>
          </div>
          <div className="module-grid grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map(({ icon: Icon, name, path, description }) => (
              <Link to={path} className="card module-card" key={path}>
                <span className="feature-icon">
                  <Icon size={21} aria-hidden="true" />
                </span>
                <h3>{name}</h3>
                <p>{description}</p>
                <ArrowRight
                  className="module-arrow"
                  size={18}
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </section>
      </main>
      <footer className="site-width landing-footer">
        <Brand />
        <p>Independent learning platform. No affiliation with Microsoft.</p>
      </footer>
    </div>
  );
}
