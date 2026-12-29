const projects = [
  ["Pakistan Tax Calculator", "Calculates withholding tax, salary tax and PTA mobile device tax using real tax-authority APIs.", "Flutter, Firebase, REST APIs", "tax-calculator"],
  ["SoulVerse", "Islamic spiritual app with daily Quranic verses, prayers and push notifications.", "Flutter, Firebase", "soulverse"],
  ["BuyFly Shop", "E-commerce app with product browsing, cart management and Firebase-backed checkout.", "Flutter, Firebase", "buyfly-shop"],
  ["Medicine Reminder", "Medication scheduling, notifications and dose tracking.", "Flutter, Firebase", "medicine-reminder"],
  ["Travel Exploration", "Travel discovery with itinerary planning and real-time data.", "Flutter, Firebase", "travel-app"],
  ["WonderTale", "Interactive storytelling app with animated story flows and custom onboarding.", "Flutter, Firebase", "wondertale"],
  ["This portfolio", "A responsive site showcasing my projects and skills.", "React", "portfolio"],
];

const skills = {
  "Backend and .NET": "C#, ASP.NET Core, ASP.NET MVC, RESTful Web APIs, Entity Framework",
  "Mobile": "Flutter, Dart, Firebase Auth, Firestore, REST integration",
  "Databases": "SQL Server, database design and normalization",
  "Security": "Authentication, claims, roles and permissions, secure data handling",
  "Tools": "Git, GitHub, Postman, Photoshop, Microsoft Office",
  "Working style": "Requirement gathering, planning, team coordination, communication",
};

const timeline = [
  ["2024 to present", "Freelance developer", "Delivering full-stack and mobile solutions independently, from requirements to deployment."],
  ["2021 to 2025", "BS Software Engineering", "Abbottabad University of Science and Technology. CGPA 3.39."],
  ["2016 to 2018", "F.Sc Pre-Medical", "Army Burn Hall College for Boys, Abbottabad."],
  ["2014 to 2016", "Matriculation (Science)", "Army Burn Hall College for Boys, Abbottabad."],
];

const certificates = [
  "Network Fundamentals (CCNA 200-301), Jan 2026, ID 9756692",
  "Project Management 101, Jan 2026, ID 9714053",
  "Introduction to Data Analytics, Jan 2026, ID 9724608",
  "Artech 2024 Freelance Projects, participation, Dec 2024",
  "Diploma in Computer Hardware and Software, AICMT, Apr 2012",
];

const hide = (e) => (e.currentTarget.style.display = "none");

export default function App() {
  return (
    <>
      <header className="nav">
        <a href="#top" className="brand">Abdullah Talha</a>
        <nav>
          {["Projects", "Skills", "Journey", "Contact"].map((s) => (
            <a key={s} href={`#${s.toLowerCase()}`}>{s}</a>
          ))}
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div>
            <h1>I build mobile apps and the backends behind them.</h1>
            <p>
              I’m Abdullah Talha, a software engineer in Islamabad working with
              Flutter and .NET. My work includes enterprise fintech applications,
              authentication modules and REST API integration.
            </p>
            <a className="btn" href="#projects">See my projects</a>
            <a className="btn ghost" href="/resume.pdf" download>Download resume</a>
          </div>
          <img src="/profile.png" alt="Abdullah Talha" onError={hide} />
        </section>

        <section id="projects">
          <h2>Projects</h2>
          <div className="projects">
            {projects.map(([name, text, stack, img]) => (
              <article key={name}>
                <img src={`/${img}.png`} alt={`${name} screenshot`} onError={hide} />
                <h3>{name}</h3>
                <p>{text}</p>
                <small>{stack}</small>
              </article>
            ))}
          </div>
        </section>

        <section id="skills">
          <h2>Skills</h2>
          <dl>
            {Object.entries(skills).map(([k, v]) => (
              <div className="row" key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </section>

        <section id="journey">
          <h2>Experience and education</h2>
          {timeline.map(([when, title, text]) => (
            <div className="row" key={title}>
              <span>{when}</span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </div>
          ))}
          <h3 className="sub">Certificates</h3>
          <ul>{certificates.map((c) => <li key={c}>{c}</li>)}</ul>
        </section>

        <section id="contact" className="contact">
          <h2>Let’s work together</h2>
          <a className="mail" href="mailto:abdullah.talha22@gmail.com">abdullah.talha22@gmail.com</a>
          <p>
            <a href="tel:+923028814246">+92 302 8814246</a>
            <a href="https://github.com/abdullahtalha22" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/abdullahtalha22/" target="_blank" rel="noreferrer">LinkedIn</a>
          </p>
        </section>
      </main>
    </>
  );
}
