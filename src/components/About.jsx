import Reveal from "./Reveal";
import {
  Code2,
  Database,
  Globe,
  BriefcaseBusiness,
} from "lucide-react";

export default function About() {
  return (
    <section className="section" id="about">
      <Reveal>

        <p className="section-subtitle">
          À propos
        </p>

        <h2 className="section-title">
          Qui suis-je ?
        </h2>

        <div className="about-card">

          <div className="about-item">
            <Code2 className="about-icon" />

            <p>
              Étudiant en 3ème année de BUT Informatique
              à l’IUT d’Orsay, passionné par le développement
              web et les technologies modernes.
            </p>
          </div>

          <div className="about-item">
            <Globe className="about-icon" />

            <p>
              Développement d’applications frontend et backend
              avec React, Angular, Laravel et .NET.
            </p>
          </div>

          <div className="about-item">
            <Database className="about-icon" />

            <p>
              Utilisation de SQL Server, MySQL, Docker,
              Git et Swagger dans différents projets
              universitaires et professionnels.
            </p>
          </div>

          <div className="about-item">
            <BriefcaseBusiness className="about-icon" />

            <p>
              Deux stages réalisés au Ministère de la Justice
              à Rabat sur des applications web professionnelles.
            </p>
          </div>

        </div>

      </Reveal>
    </section>
  );
}