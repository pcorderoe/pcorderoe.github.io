import type { Metadata } from "next";
import Logo from "../../logo";
import InboxDemo from "./inbox-demo";
import Zero from "./zero";

const EMAIL = "patricio@espejozen.cl";
const url = "https://espejozen.cl/projects/chillka";
const title = "Chillka, a calm inbox in your terminal";
const description =
  "An email client for macOS that runs in the terminal, designed around getting every account to zero. A personal project by Patricio Cordero.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["Chillka", "email client", "terminal", "TUI", "inbox zero", "Rust", "macOS", "Patricio Cordero"],
  alternates: { canonical: "/projects/chillka" },
  openGraph: {
    type: "article",
    locale: "en_US",
    url,
    siteName: "Patricio Cordero",
    title,
    description,
    images: [{ url: "/chillka-og.png", width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/chillka-og.png"] },
};

const APP = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Chillka",
  url,
  image: "https://espejozen.cl/chillka-og.png",
  description,
  applicationCategory: "CommunicationApplication",
  operatingSystem: "macOS",
  inLanguage: "es",
  author: { "@type": "Person", name: "Patricio Cordero", url: "https://espejozen.cl" },
};

const DECISIONS = [
  {
    title: "The screen never waits for the network",
    text: "It reads only from a database on the Mac. A separate worker per account syncs, sends and listens for new mail, so every key responds at once.",
  },
  {
    title: "Changes survive a lost connection",
    text: "Archiving, snoozing and sending go into a local queue first. If the connection drops or the app closes, they finish the next time.",
  },
  {
    title: "Designed emails keep their design",
    text: "A hidden browser draws the message with scripts turned off, and the terminal shows the result. Links still open and text can still be copied.",
  },
  {
    title: "Attachments wait until you ask",
    text: "In testing, a 24 MB email opened after downloading 0.13 MB. The files stay on the server until you want them.",
  },
];

export default function Chillka() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(APP) }} />
      <div className="wrap">
        <header className="nav">
          <a className="brand" href="/" aria-label="Patricio Cordero, home">
            <Logo />
          </a>
          <nav>
            <a href="/#work">Work</a>
            <a href="/#experience">Experience</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>
      </div>

      <main className="chillka">
        <div className="wrap ck-hero">
          <div className="ck-name">
            <Zero tile />
            <h1>Chillka</h1>
          </div>
          <p>
            A calm inbox in your terminal. An email client for macOS that I designed around one goal: getting every
            account to zero.
          </p>
        </div>

        <div className="ck-stage">
          <div className="wrap">
            <InboxDemo />
            <p className="ck-note">
              This is a simulator with sample emails: empty it with the options at the bottom<span className="keys-tip">, or click it and use the keys</span>. The
              real Chillka runs in your Mac&apos;s terminal, not in the browser.
            </p>
          </div>
        </div>

        <section>
          <div className="wrap ck-why">
            <h2>Why I built it</h2>
            <div>
              <p>
                I handle several email accounts, personal and work. I wanted to empty each one from the keyboard, inside
                the terminal, and none of the clients I looked at worked the way I do.
              </p>
              <p>
                So Chillka opens on what needs me: what I snoozed and is due, what I haven&apos;t read and what I&apos;m
                following up. Promotions wait on their own. Accounts never mix.
              </p>
            </div>
          </div>
        </section>

        <section className="ck-shot">
          <div className="wrap">
            <h2>The real app</h2>
            <picture>
              <source media="(max-width: 880px)" srcSet="/chillka-mobile.png" width={785} height={870} />
              <img
                src="/chillka.png"
                width={1935}
                height={1005}
                loading="lazy"
                alt="Chillka running in a terminal: account tabs on top, folders on the left, pending mail in the middle and an open email on the right"
              />
            </picture>
            <p className="ck-note">Its interface is in Spanish, shown here with sample data.</p>
          </div>
        </section>

        <section className="ck-decisions">
          <div className="wrap">
            <h2>Decisions that shaped it</h2>
            <dl>
              {DECISIONS.map((d) => (
                <div key={d.title}>
                  <dt>{d.title}</dt>
                  <dd>{d.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section>
          <div className="wrap ck-two">
            <div>
              <h2>How it was made</h2>
              <p>
                I defined the product, the design and the priorities, and I use it with my own accounts. I built it with
                AI: Claude wrote the code, checked by automated tests and full runs against test mail servers.
              </p>
              <p>Rust, SQLite, IMAP and SMTP, with Google sign-in. There is no Chillka server in between.</p>
            </div>
            <div>
              <h2>The name</h2>
              <p>
                Chillka means &ldquo;letter&rdquo; in Mapudungun, the language of the Mapuche people of southern Chile
                and Argentina. It also happens to start with &ldquo;chill&rdquo;.
              </p>
              <p>The icon is a zero, the empty inbox, cut from the same facets as my own logo.</p>
            </div>
          </div>
        </section>
      </main>

      <section id="contact" className="contact">
        <div className="wrap">
          <h2>Want to see it running?</h2>
          <a className="email" href={`mailto:${EMAIL}?subject=Chillka`}>
            {EMAIL}
          </a>
          <div className="links">
            <a href="/">More about me</a>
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
