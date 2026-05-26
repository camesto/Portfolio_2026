import { skills } from "../data/portfolioData";

export default function Skills() {
  return (
    <section className="section" id="skills">
      <p className="section-subtitle">Compétences</p>
      <h2 className="section-title">Technologies utilisées</h2>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill.name}>
            {skill.logo && <img src={skill.logo} alt={skill.name} />}
            <span>{skill.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}