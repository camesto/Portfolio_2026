import { useState } from "react";
import { Menu, X, Download } from "lucide-react";

const links = [
  { label: "Accueil", href: "#home" },
  { label: "À propos", href: "#about" },
  { label: "Compétences", href: "#skills" },
  { label: "Expériences", href: "#experience" },
  { label: "Projets", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <a href="#home" className="logo">Chadi.</a>

      <ul className={open ? "nav-links active" : "nav-links"}>
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          </li>
        ))}

        <li>
          <a className="nav-cv" href="/cv-chadi.pdf" download>
            <Download size={16} />
            CV
          </a>
        </li>
      </ul>

      <button className="menu-button" onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
    </nav>
  );
}