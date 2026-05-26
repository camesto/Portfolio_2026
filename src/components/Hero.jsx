export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-subtitle">
          Développeur Web & Full Stack
        </p>

        <h1>
          Salut, moi c'est <span>Chadi Amestoun</span>
        </h1>

        <p className="hero-description">
          Étudiant en BUT Informatique passionné par le développement
          d’applications web modernes avec React, Angular, .NET,
          Docker et SQL Server.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="hero-button">
            Voir mes projets
          </a>

          <a href="/cv-chadi.pdf" download className="hero-outline">
            Télécharger CV
          </a>
        </div>
      </div>

      <div className="hero-image-container">
        <div className="hero-image-glow"></div>

        <img
          src="/profile.jpg"
          alt="Chadi"
          className="hero-image"
        />
      </div>
    </section>
  );
}