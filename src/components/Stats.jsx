const stats = [
  { number: "2", label: "Stages web" },
  { number: "10+", label: "Technologies" },
  { number: "6+", label: "Projets réalisés" },
  { number: "3", label: "Années BUT Info" },
];

export default function Stats() {
  return (
    <section className="stats-section">
      {stats.map((stat) => (
        <div className="stat-card" key={stat.label}>
          <h3>{stat.number}</h3>
          <p>{stat.label}</p>
        </div>
      ))}
    </section>
  );
}