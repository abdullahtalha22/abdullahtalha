import { useState, useEffect } from "react";

const projects = [
  ["Pakistan Tax Calculator", "Calculates withholding tax, salary tax and PTA mobile device tax using real tax-authority APIs.", "Flutter, Firebase, REST APIs", "tax-calculator"],
  ["WonderTale", "Interactive storytelling app with animated story flows and custom onboarding.", "Flutter, Firebase", "wondertale", "https://github.com/abdullahtalha22/storyverse_app"],
  ["SoulVerse", "Islamic spiritual app with daily Quranic verses, prayers and push notifications.", "Flutter, Firebase", "soulverse"],
  ["BuyFly Shop", "E-commerce app with product browsing, cart management and Firebase-backed checkout.", "Flutter, Firebase", "buyfly-shop"],
  ["Medicine Reminder", "Medication scheduling, notifications and dose tracking.", "Flutter, Firebase", "medicine-reminder"],
  ["Travel Exploration", "Travel discovery with itinerary planning and real-time data.", "Flutter, Firebase", "travel-app"],
  ["This portfolio", "A responsive site showcasing my projects and skills.", "React", "portfolio"],
];

const skills = {
  "Mobile": "Flutter, Dart, Firebase Auth, Firestore",
  "Web": "React, JavaScript, HTML, CSS, Tailwind CSS",
  "Backend and .NET": "C#, ASP.NET Core, ASP.NET MVC, RESTful Web APIs, Entity Framework",
  "Data and security": "SQL Server, Database design, Authentication, Roles and permissions",
  "Tools": "Git, GitHub, Postman, Photoshop, Microsoft Office",
  "Working style": "Requirement gathering, Planning, Teamwork, Leadership, Communication",
};

const timeline = [
  ["2024 to present", "Freelance developer", "Built many mobile and web projects for organizations, from requirements to deployment."],
  ["2021 to 2025", "BS Software Engineering", "Abbottabad University of Science and Technology."],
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

const tabs = ["Home", "About", "Projects", "Skills", "Experience", "Contact"];
const stats = [["5+", "Certificates"], ["2024", "Freelancing since"], ["Many", "Mobile and web projects built for organizations"]];
const roles = ["Mobile App Developer", ".NET Developer", "Web Developer", "Flutter Developer", "Software Engineer"];

function Typing() {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const full = !del && n === roles[i].length;
    const id = setTimeout(() => {
      if (full) setDel(true);
      else if (del && n === 0) { setDel(false); setI((i + 1) % roles.length); }
      else setN(n + (del ? -1 : 1));
    }, full ? 1500 : del ? 40 : 85);
    return () => clearTimeout(id);
  }, [i, n, del]);

  return <em><span className="typing">{roles[i].slice(0, n)}</span></em>;
}
const services = [
  ["Mobile App Development", "Cross-platform Android and iOS apps with Flutter, Dart and Firebase.", "M7 2h10v20H7z M11 18h2"],
  ["Web and Backend Development", "Web apps and RESTful APIs with React, ASP.NET Core and SQL Server.", "M8 7l-5 5 5 5 M16 7l5 5-5 5"],
  ["UI/UX Design", "Clean, responsive, user-centred interfaces that are easy to use.", "M4 4l7 17 2-8 8-2z"],
];
const fromHash = () => tabs.find((t) => "#" + t.toLowerCase() === window.location.hash) || "Home";
const hide = (e) => (e.currentTarget.style.display = "none");
const link = { target: "_blank", rel: "noopener noreferrer" };

export default function App() {
  const [tab, setTab] = useState(fromHash);

  useEffect(() => {
    const sync = () => setTab(fromHash());
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <div className="app">
      <header>
        <a href="#home" className="brand">ABDULLAH TALHA</a>
        <nav>
          <i className="blob" style={{ "--i": tabs.indexOf(tab) }} />
          {tabs.map((t) => (
            <a key={t} href={`#${t.toLowerCase()}`} aria-current={tab === t ? "page" : undefined}>{t}</a>
          ))}
        </nav>
        <a href="#contact" className="btn small">Hire me</a>
      </header>

      <main>
        <div className="page" key={tab}>
          {tab === "Home" && (
            <div className="hero">
              <div>
                <h1>Hi! I’m Abdullah Talha <Typing /></h1>
                <p className="lead">I turn ideas into scalable, secure and user-focused products.</p>
                <a className="btn" href="#contact">Let’s connect</a>
                <a className="btn alt" href="#projects">See my work</a>
              </div>
              <div className="visual">
                <div className="orb">AT</div>
                <img src="/profile.png" alt="Abdullah Talha" onError={hide} />
                {stats.map(([n, l]) => <div className="stat" key={l}><b>{n}</b><span>{l}</span></div>)}
              </div>
            </div>
          )}

          {tab === "About" && (
            <>
              <h2>About me</h2>
              <p className="lead wide">I’m a software engineer based in Islamabad with hands-on experience in enterprise fintech applications, authentication modules and REST API integration. I combine practical mobile development with growing backend expertise in C# and .NET.</p>
              <div className="cards three">
                {services.map(([h, p, d]) => (
                  <article className="card" key={h}>
                    <div className="icon"><svg viewBox="0 0 24 24"><path d={d} /></svg></div>
                    <h3>{h}</h3>
                    <p>{p}</p>
                  </article>
                ))}
              </div>
            </>
          )}

          {tab === "Projects" && (
            <>
              <h2>Featured projects</h2>
              <div className="cards works">
                {projects.map(([name, text, stack, img, code]) => (
                  <article className="card" key={name}>
                    <div className="frame">
                      {name[0]}
                      <img src={`/${img}.png`} alt={`${name} screenshot`} onError={hide} />
                    </div>
                    <h3>{name}</h3>
                    <p>{text}</p>
                    <small>{stack}</small>
                    {code && <a className="gh" href={code} {...link}>View code ↗</a>}
                  </article>
                ))}
                <a className="card more" href="https://github.com/abdullahtalha22" {...link}>
                  <h3>More on GitHub ↗</h3>
                </a>
              </div>
            </>
          )}

          {tab === "Skills" && (
            <>
              <h2>Skills and tools</h2>
              <div className="cards three">
                {Object.entries(skills).map(([k, v]) => (
                  <article className="card" key={k}>
                    <h3>{k}</h3>
                    <div className="chips">{v.split(", ").map((x) => <span key={x}>{x}</span>)}</div>
                  </article>
                ))}
              </div>
            </>
          )}

          {tab === "Experience" && (
            <>
              <h2>Experience and education</h2>
              <div className="cards two">
                <div>
                  {timeline.map(([when, title, info]) => (
                    <div className="row" key={title}><small>{when}</small><h3>{title}</h3><p>{info}</p></div>
                  ))}
                </div>
                <article className="card">
                  <h3>Certificates (5+)</h3>
                  <ul>{certificates.map((c) => <li key={c}>{c}</li>)}</ul>
                </article>
              </div>
            </>
          )}

          {tab === "Contact" && (
            <div className="center">
              <h2>Let’s work together</h2>
              <p className="lead wide">Have an app or website in mind, or a role to fill? I’d be glad to hear from you.</p>
              <div className="contacts">
                {[
                  ["fas fa-phone", "Phone", "+92 302 8814246"],
                  ["fas fa-envelope", "Email", "abdullah.talha22@gmail.com", "mailto:abdullah.talha22@gmail.com"],
                  ["fas fa-location-dot", "Location", "Islamabad, Pakistan"],
                  ["fab fa-github", "GitHub", "abdullahtalha22", "https://github.com/abdullahtalha22"],
                  ["fab fa-linkedin-in", "LinkedIn", "abdullahtalha22", "https://www.linkedin.com/in/abdullahtalha22/"],
                ].map(([icon, label, value, url]) => {
                  const Tag = url ? "a" : "div";
                  return (
                    <Tag className="card contact" key={label} {...(url ? { href: url, ...link } : {})}>
                      <i className={icon} aria-hidden="true" />
                      <h3>{label}</h3>
                      <span>{value}</span>
                    </Tag>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
