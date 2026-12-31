import "@fontsource/barlow-condensed/latin-600.css";
import { createRoot } from "react-dom/client";
import { useState, useEffect } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  Menu,
  X,
  Plus,
  BrainCircuit,
  CodeXml,
  Cloud,
  Layers,
  Copy,
  Check,
  GraduationCap,
} from "lucide-react";
import "@fontsource-variable/manrope/index.css";
import "./style.css";
import { jobs, skills, projects } from "./data";
const links = [
  "Home",
  "About",
  "Projects",
  "Experience",
  "Skills",
  "Education",
  "Contact",
];
const portrait = Object.values(
  import.meta.glob("./portrait.{jpg,jpeg,png,webp}", {
    eager: true,
    import: "default",
  }),
)[0];
const email = "pratyusharudrarajur@gmail.com";
function Header() {
  const [open, toggle] = useState(false);
  const [current, set] = useState("home");
  useEffect(() => {
    const sections = document.querySelectorAll("section,footer");
    function update() {
      const last = Array.from(sections)
        .filter((el) => el.getBoundingClientRect().top < 170)
        .pop();
      set(last?.id || "home");
    }
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") toggle(false);
      }}
    >
      <div className="wrap flex items-center justify-between">
        <a
          href="#home"
          className="brand"
          aria-label="Pratyusha Rudraraju home"
          onClick={() => toggle(false)}
        >
          <img src={import.meta.env.BASE_URL + "mark.svg"} alt="" />
          PR
        </a>
        <nav id="links" className={open ? "open" : ""}>
          {links.slice(0, -1).map((label) => (
            <a
              key={label}
              href={"#" + label.toLowerCase()}
              aria-current={
                current === label.toLowerCase() ? "location" : undefined
              }
              onClick={() => toggle(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="pill" onClick={() => toggle(false)}>
          Contact <ArrowUpRight size={16} />
        </a>
        <button
          className="menu"
          aria-expanded={open}
          aria-controls="links"
          aria-label="Navigation menu"
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
function Chapter({ index, title, children }) {
  return (
    <section id={links[index].toLowerCase()} className="wrap chapter">
      <small>
        0{index} / {links[index]}
      </small>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
function Projects() {
  const [active, set] = useState(0);
  const [title, tech, problem, work, result] = projects[active];
  return (
    <Chapter index={2} title="Selected work">
      <div className="showcase">
        <div>
          {projects.map(([name], i) => (
            <button
              key={name}
              aria-pressed={i === active}
              onClick={() => set(i)}
            >
              <small>{jobs[i][0]}</small>
              {name}
              <ArrowUpRight size={21} />
            </button>
          ))}
        </div>
        <article aria-live="polite">
          <h3>{title}</h3>
          <p>
            {problem} {work}
          </p>
          <h4>Outcome</h4>
          <p>{result}</p>
          <div className="tags">
            {tech.split(" · ").map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </article>
      </div>
    </Chapter>
  );
}
function Contact() {
  const [copied, set] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      set(true);
      setTimeout(() => set(false), 2000);
    } catch {
      window.location.href = "mailto:" + email;
    }
  }
  return (
    <footer id="contact">
      <div className="wrap">
        <small>06 / Contact</small>
        <h2>Let’s talk.</h2>
        <div className="flex gap-3 items-center">
          <a href={"mailto:" + email}>{email}</a>
          <button onClick={copy} aria-label={copied ? "Copied" : "Copy email"}>
            {copied ? <Check size={18} /> : <Copy size={18} />}
          </button>
        </div>
        <div className="flex gap-6 mt-14">
          <a href="https://www.linkedin.com/in/pratyusha-rudraraju/">
            LinkedIn ↗
          </a>
          <a href="https://github.com/prudraraju2001">GitHub ↗</a>
          <a className="ml-auto" href="#home" aria-label="Back to top">
            <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
function App() {
  return (
    <>
      <a className="sr-only focus:not-sr-only" href="#home">
        Skip to content
      </a>
      <Header />
      <main>
        <section id="home">
          <div className="wrap hero">
            <div className="intro">
              <small>Gen AI Forward Deployed Engineer</small>
              <h1>
                Pratyusha <span>Rudraraju</span>
              </h1>
              <p>
                I work alongside frontline teams to build AI that helps people
                check pharmacy coverage, research permits and catch fraud in
                real time.
              </p>
              <div className="flex flex-wrap items-center gap-7 mt-9">
                <a href="#projects" className="pill solid">
                  View projects <ArrowDown size={17} />
                </a>
                <a className="textlink" href="#about">
                  About me <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
            <figure>
              {portrait ? (
                <img
                  src={portrait}
                  width="1254"
                  height="1254"
                  alt="Pratyusha Rudraraju"
                  fetchPriority="high"
                />
              ) : (
                <span aria-hidden="true">PR</span>
              )}
            </figure>
          </div>
        </section>
        <div className="metrics">
          <div className="wrap">
            {[
              ["10+", "Years of experience"],
              ["0.71 → 0.91", "Answer faithfulness"],
              ["<40 ms", "Fraud scoring · p99"],
            ].map(([n, label]) => (
              <div key={n}>
                <b>{n}</b>
                {label}
              </div>
            ))}
          </div>
        </div>
        <Chapter index={1} title="Behind the systems">
          <div className="grid md:grid-cols-2 gap-8">
            <h3>My work starts with the person who needs an answer.</h3>
            <div>
              <p>
                I began building patient portals in Python at Apollo Health. A
                decade of work across healthcare, retail, banking and public
                service has brought me back to healthcare, this time building AI
                with pharmacists and call-center teams.
              </p>
              <p>
                I shadow agents, trace how they verify a claim and build those
                checks into the tools they use. In my retrieval work, combining
                hybrid search, query rewriting and reranking helped raise answer
                faithfulness from 0.71 to 0.91.
              </p>
            </div>
          </div>
        </Chapter>
        <Projects />
        <Chapter index={3} title="Career timeline">
          {jobs.map(([company, role, date, body], i) => (
            <details key={company} open={i === 0}>
              <summary>
                <small>{date}</small>
                <h3>{company}</h3>
                <span>{role}</span>
                <Plus />
              </summary>
              <p>{body}</p>
            </details>
          ))}
        </Chapter>
        <Chapter index={4} title="Technical toolkit">
          <div className="grid md:grid-cols-2 gap-5">
            {skills.map(([name, tools], i) => {
              const Icon = [BrainCircuit, Layers, CodeXml, Cloud][i];
              return (
                <article key={name}>
                  <Icon />
                  <h3>{name}</h3>
                  <div className="tags">
                    {tools.split(", ").map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </Chapter>
        <Chapter index={5} title="Education">
          <div className="flex gap-6">
            <GraduationCap size={38} className="shrink-0" />
            <div>
              <h3>B.Tech, Computer Science &amp; Engineering</h3>
              <p>GITAM University · Hyderabad · 2015</p>
            </div>
          </div>
        </Chapter>
      </main>
      <Contact />
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
