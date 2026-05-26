import { Mail, Phone, MapPin, Download } from "lucide-react";

export default function Contact() {
  return (
    <section className="section" id="contact">
      <p className="section-subtitle">Contact</p>
      <h2 className="section-title">Me contacter</h2>

      <div className="contact-card">
        <p>
          Je suis actuellement étudiant en BUT Informatique et ouvert aux
          opportunités en développement web, frontend, backend ou full-stack.
        </p>

        <div className="contact-links">
          <a href="mailto:amestoun123@gmail.com">
            <Mail size={20} />
            amestoun123@gmail.com
          </a>

          <a href="tel:+33744705745">
            <Phone size={20} />
            07 44 70 57 45
          </a>

          <span>
            <MapPin size={20} />
            Aubervilliers, France
          </span>
        </div>

        <a className="cv-button" href="/cv-chadi.pdf" download>
          <Download size={20} />
          Télécharger mon CV
        </a>
      </div>
    </section>
  );
}