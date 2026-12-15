import Image from "next/image";
import AskDemo from "./ask-demo";
import LocalTime from "./local-time";
import Logo from "./logo";
import Zero from "./projects/chillka/zero";

const EMAIL = "patricio@espejozen.cl";
const LINKEDIN = "https://www.linkedin.com/in/patriciocorderoespejo/";
const GITHUB = "https://github.com/pcorderoe";

const ROLES = [
  { when: "2011 to 2013", title: "Project Lead", org: "Aeurus, Mandril" },
  { when: "2013 to 2016", title: "IT Coordinator", org: "Grupo MCV, Derecho a Saber" },
  { when: "2016 to 2017", title: "Fullstack Developer", org: "International Quality Systems" },
  { when: "2017 to 2021", title: "Software Engineer", org: "Tecnigen, healthcare" },
  { when: "2021 to today", title: "Tech Lead", org: "easycancha", current: true },
];

const SEGMENTS = [
  { left: 0, width: 12.5, kind: "old" },
  { left: 12.5, width: 18.75, kind: "old" },
  { left: 31.25, width: 6.25, kind: "" },
  { left: 37.5, width: 25, kind: "" },
  { left: 62.5, width: 37.5, kind: "now" },
];

const PERSON = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Patricio Cordero Espejo",
  alternateName: "Patricio Cordero",
  url: "https://espejozen.cl",
  image: "https://espejozen.cl/patricio.jpg",
  email: "mailto:patricio@espejozen.cl",
  jobTitle: "Tech Lead and Senior Software Engineer",
  description:
    "Tech Lead and Senior Software Engineer with 15 years building software. Leads architecture and product engineering; previously built software for hospitals and clinics.",
  address: { "@type": "PostalAddress", addressLocality: "Concepción", addressRegion: "Biobío", addressCountry: "CL" },
  worksFor: { "@type": "Organization", name: "easycancha", url: "https://www.easycancha.com" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Instituto Profesional Virginio Gómez" },
  knowsAbout: [
    "Software architecture",
    "Technical leadership",
    "Domain-driven design",
    "Hexagonal architecture",
    "CI/CD",
    "AWS",
    "TypeScript",
    "Node.js",
    "React",
    "React Native",
    ".NET",
    "Healthcare software",
  ],
  sameAs: [LINKEDIN, GITHUB],
};

const CASES = [
  {
    result: "Recurring revenue",
    title: "Prime subscriptions, easycancha",
    text: "Led and built the membership product: auto-renewal, offers, benefits and member pricing.",
  },
  {
    result: "Callbacks to hexagonal",
    title: "Platform re-architecture, easycancha",
    text: "Moved the API to a layered DDD design, with CI/CD to new AWS clusters.",
  },
  {
    result: "Critical results, in real time",
    title: "Patient safety alerts, Tecnigen",
    text: "Notifications and a live dashboard of critical lab values for hospitals and clinics.",
  },
];

export default function Portfolio() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON) }} />
      <div className="wrap">
        <header className="nav">
          <a className="brand" href="/" aria-label="Patricio Cordero, home">
            <Logo />
          </a>
          <nav>
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>

        <div className="hero">
          <div className="hero-copy">
            <h1>I turn complex problems into reliable software.</h1>
            <div className="actions">
              <a className="btn solid" href={`mailto:${EMAIL}`}>
                Email me
              </a>
              <a className="btn line" href={LINKEDIN} target="_blank" rel="noopener">
                View LinkedIn
              </a>
            </div>
            <p className="loc">
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </svg>
              Concepción, Chile
              <LocalTime />
            </p>
          </div>
          <AskDemo />
        </div>
      </div>

      <section className="about" id="about">
        <div className="wrap about-grid">
          <div className="photo">
            <Image src="/patricio.jpg" alt="Patricio Cordero" width={220} height={220} priority />
          </div>
          <div className="about-text">
            <h2>Hi, I&apos;m Patricio Cordero.</h2>
            <p>
              I&apos;m a Tech Lead and Senior Software Engineer based in Concepción, Chile. I lead architecture and
              product engineering at easycancha, and before that I built software for hospitals and clinics at
              Tecnigen.
            </p>
            <p>I like hard problems, small teams and systems that keep working long after launch.</p>
          </div>
        </div>
      </section>

      <section className="args" aria-label="Why talk to me">
        <div className="wrap">
          <ul>
            <li>
              <strong>15 years</strong> building software.
            </li>
            <li>
              <strong>Leading projects</strong> since my first software job.
            </li>
            <li>
              <strong>Healthcare, sports, industry.</strong> Different worlds, same rigor.
            </li>
            <li>
              <strong>Idea to production,</strong> end to end.
            </li>
          </ul>
        </div>
      </section>

      <section id="experience">
        <div className="wrap">
          <h2>Experience</h2>
          <div className="tl">
            <div className="tl-years" aria-hidden="true">
              <span style={{ position: "absolute", left: 0 }}>2011</span>
              <span style={{ position: "absolute", left: "25%" }}>2015</span>
              <span style={{ position: "absolute", left: "56.25%" }}>2020</span>
              <span style={{ position: "absolute", right: 0 }}>Today</span>
            </div>
            <div className="tl-bar" aria-hidden="true">
              {SEGMENTS.map((s) => (
                <div key={s.left} className={`seg ${s.kind}`} style={{ left: `${s.left}%`, width: `${s.width}%` }} />
              ))}
            </div>
            <div className="tl-roles">
              {ROLES.map((r) => (
                <div key={r.when} className={`role${r.current ? " current" : ""}`}>
                  <div className="when">{r.when}</div>
                  <strong>{r.title}</strong>
                  <span>{r.org}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="work">
        <div className="wrap">
          <h2>Selected work</h2>
          <div className="cases">
            {CASES.map((c) => (
              <div key={c.title} className="case">
                <div className="result">{c.result}</div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
          <a className="own" href="/projects/chillka">
            <Zero tile />
            <div>
              <h3>Chillka</h3>
              <p>A personal project: an email client for the terminal, designed around getting every account to zero.</p>
            </div>
            <span className="more">Try it in your browser</span>
          </a>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="wrap">
          <h2>Have a hard problem? Let&apos;s talk.</h2>
          <a className="email" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          <div className="links">
            <a href={LINKEDIN} target="_blank" rel="noopener">
              LinkedIn
            </a>
            <a href={GITHUB} target="_blank" rel="noopener">
              GitHub
            </a>
          </div>
        </div>
        <Logo className="ghost" light="#fff" dark="#fff" />
      </section>
      <footer>
        <div className="wrap">© {new Date().getFullYear()} Patricio Cordero</div>
      </footer>
    </>
  );
}
