const experiences = [
  {
    title: "Stage Développement Web",
    company: "Ministère de la Justice - Rabat",
    date: "Janvier 2026 - Mai 2026",
    logo: "Logo/MJ-Maroc.png",
    description:
      "Développement d’un Back Office Angular pour la gestion et la vérification des comptes des auxiliaires judiciaires. Intégration avec une API .NET, utilisation de Swagger, SQL Server et Docker.",
  },
  {
    title: "Stage Développement Web",
    company: "Ministère de la Justice - Rabat",
    date: "Avril 2025 - Juillet 2025",
    logo: "Logo/MJ-Maroc.png",
    description:
      "Développement d’une application de gestion des ordres de mission avec Laravel, Blade, MySQL, Git et Docker.",
  },
];

export default function Experience() {
  return (
    <section className="section" id="experience">
      <p className="section-subtitle">Expériences</p>
      <h2 className="section-title">Mon parcours professionnel</h2>

      <div className="timeline">
        {experiences.map((exp, index) => (
          <div className="timeline-card" key={index}>
            <div className="experience-top">
              <img src={exp.logo} alt={exp.company} />

              <div>
                <p className="timeline-date">{exp.date}</p>
                <h3>{exp.title}</h3>
                <h4>{exp.company}</h4>
              </div>
            </div>

            <p className="timeline-description">{exp.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}