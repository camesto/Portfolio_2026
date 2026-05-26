const education = [
  {
    title: "BUT Informatique",
    school: "Université Paris-Saclay — IUT Orsay",
    date: "2023 - 2026",
    logo: "Logo/Logotype UPSaclay_RVB.png",
  },

  {
    title: "Baccalauréat Sciences Physiques",
    school: "Institut Thomas Edison — Rabat",
    date: "2021 - 2022",
    logo: "Logo/thomas-edison.png",
  },
];

export default function Education() {
  return (
    <section className="section" id="education">
      <p className="section-subtitle">Formation</p>

      <h2 className="section-title">
        Mon parcours scolaire
      </h2>

      <div className="education-grid">
        {education.map((item) => (
          <div className="education-card" key={item.title}>

            <div className="education-top">
              <img src={item.logo} alt="" />

              <div>
                <p className="education-date">
                  {item.date}
                </p>

                <h3>{item.title}</h3>
              </div>
            </div>

            <p>{item.school}</p>

          </div>
        ))}
      </div>
    </section>
  );
}