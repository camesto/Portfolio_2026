import { projects } from "../data/portfolioData";
import Reveal from "./Reveal";

export default function Projects() {
  return (
    <section className="section" id="projects">
      <Reveal>
        <p className="section-subtitle">Projets</p>
        <h2 className="section-title">Quelques réalisations</h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={project.title}>
              <div className="project-image">
                {project.image ? (
                  <img src={project.image} alt={project.title} />
                ) : (
                  <span>Image du projet bientôt</span>
                )}
              </div>

              <span className="project-number">0{index + 1}</span>

              <h3>{project.title}</h3>

              <div className="project-tech-list">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <p className="project-description">{project.description}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}