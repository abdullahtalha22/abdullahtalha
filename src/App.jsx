import { useState, useEffect } from "react";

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

const tabs = ["Home", "About", "Projects", "Skills", "Journey", "Contact"];
const fromHash = () => tabs.find((t) => "#" + t.toLowerCase() === window.location.hash) || "Home";
const roles = ["Software Engineer", "Flutter Developer", ".NET Developer", "Mobile App Developer"];
const stackList = ["Flutter","Dart","Firebase","C#","ASP.NET Core","SQL Server","REST APIs","Entity Framework","Git","Postman"];
const hide = (e) => (e.currentTarget.style.display = "none");

export default function App() {
  const [tab, setTab] = useState(fromHash);

  const [role, setRole] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setRole((r) => (r + 1) % roles.length), 2800);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const sync = () => setTab(fromHash());
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <div className="shell">
      <header>
        <a href="#home" className="brand">Abdullah Talha</a>
        <nav>
          {tabs.map((t) => (
            <a key={t} href={`#${t.toLowerCase()}`} aria-current={tab === t ? "page" : undefined}>{t}</a>
          ))}
        </nav>
      </header>

      <main key={tab}>
        {tab === "Home" && (
          <div>
            <div className="split">
              <div className="intro">
                <p className="hello">👋 Hello, I’m Abdullah Talha</p>
                <h1><span className="role" key={role}>{roles[role]}</span></h1>
                <p className="lead">I build mobile apps and secure backends with Flutter, Firebase, C# and ASP.NET Core.</p>
                <a className="btn" href="#projects">View projects</a>
                <a className="btn ghost" href="#contact">Hire me</a>
              </div>
              <div className="orbit">
                <div className="ring" />
                <img src="/profile.png" alt="Abdullah Talha" onError={hide} />
                {["Flutter", ".NET", "Firebase", "SQL"].map((x) => <span key={x}>{x}</span>)}
              </div>
            </div>
            <div className="marquee" aria-hidden="true">
              <div>{[...stackList, ...stackList].map((x, i) => <span key={i}>{x}</span>)}</div>
            </div>
          </div>
        )}

        {tab === "About" && (
          <div className="split">
            <div>
              <h2>About me</h2>
              <p className="lead">I combine practical mobile development with growing backend expertise, and deliver full-stack solutions independently.</p>
            </div>
            <div className="cards">
              {[
                ["Enterprise fintech", "Hands-on work with fintech applications and authentication modules."],
                ["Secure access", "Claims, roles, permissions and careful data handling."],
                ["APIs and data", "REST integration, SQL Server and database design."],
                ["Idea to delivery", "Requirement analysis, planning and deployment as a freelancer."],
              ].map(([h, p]) => <div className="card" key={h}><h3>{h}</h3><p>{p}</p></div>)}
            </div>
          </div>
        )}

        {tab === "Projects" && (
          <div>
            <h2>Projects</h2>
            <div className="grid">
              {projects.map(([name, text, stack, img]) => (
                <article className="card project" key={name}>
                  <div className="shot">
                    {name[0]}
                    <img src={`/${img}.png`} alt={`${name} screenshot`} onError={hide} />
                  </div>
                  <h3>{name}</h3>
                  <p>{text}</p>
                  <code>{stack}</code>
                </article>
              ))}
              <a className="card project more" href="https://github.com/abdullahtalha22" target="_blank" rel="noreferrer">
                <h3>More on GitHub</h3>
                <p>Browse my code</p>
              </a>
            </div>
          </div>
        )}

        {tab === "Skills" && (
          <div>
            <h2>Skills</h2>
            <div className="cards three">
              {Object.entries(skills).map(([k, v]) => (
                <div className="card" key={k}>
                  <h3>{k}</h3>
                  <div className="chips">{v.split(", ").map((x) => <span key={x}>{x}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "Journey" && (
          <div className="split top">
            <div>
              <h2>Experience and education</h2>
              {timeline.map(([when, title, info]) => (
                <div className="step" key={title}><code>{when}</code><h3>{title}</h3><p>{info}</p></div>
              ))}
            </div>
            <div className="card">
              <h3>Certificates</h3>
              <ul>{certificates.map((c) => <li key={c}>{c}</li>)}</ul>
            </div>
          </div>
        )}

        {tab === "Contact" && (
          <div className="center">
            <h2>Let’s build something</h2>
            <a className="mail" href="mailto:abdullah.talha22@gmail.com">abdullah.talha22@gmail.com</a>
            <p>Islamabad, Pakistan</p>
            <div>
              <a className="btn" href="https://github.com/abdullahtalha22" target="_blank" rel="noreferrer">GitHub</a>
              <a className="btn ghost" href="https://www.linkedin.com/in/abdullahtalha22/" target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="btn ghost" href="tel:+923028814246">Call me</a>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
