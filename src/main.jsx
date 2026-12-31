import { createRoot } from "react-dom/client";
import { useState, useEffect } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  Menu,
  X,
  Plus,
  HeartPulse,
  Wind,
  ShieldCheck,
  GraduationCap,
} from "lucide-react";
import "@fontsource-variable/manrope/index.css";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./style.css";
import portrait from "./portrait.png";
import { jobs, skills, projects } from "./data";
const links = [
  "Home",
  "About",
  "Skills",
  "Experience",
  "Projects",
  "Education",
];
const email = "pratyusharudrarajur@gmail.com";
function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    const sections = document.querySelectorAll("section,footer");
    function update() {
      const current = Array.from(sections)
        .filter((el) => el.getBoundingClientRect().top <= 150)
        .pop();
      setActive(current?.id || "home");
    }
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div className="wrap flex items-center justify-between">
        <a
          className="logo"
          href="#home"
          aria-label="Pratyusha Rudraraju home"
          onClick={() => setOpen(false)}
        >
          PR<span>.</span>
        </a>
        <nav id="navigation" className={open ? "open" : ""}>
          {links.map((name) => (
            <a
              key={name}
              onClick={() => setOpen(false)}
              aria-current={
                active === name.toLowerCase() ? "location" : undefined
              }
              href={"#" + name.toLowerCase()}
            >
              {name}
            </a>
          ))}
        </nav>
        <a href="#contact" className="pill" onClick={() => setOpen(false)}>
          Get in touch <ArrowUpRight size={17} />
        </a>
        <button
          className="menu"
          aria-label="Navigation menu"
          aria-controls="navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
function Section({ title, children }) {
  return (
    <section className="block-section" id={title.split(" ")[0].toLowerCase()}>
      <div className="wrap">
        <h2>
          {title}
          <span>.</span>
        </h2>
        {children}
      </div>
    </section>
  );
}
function Project({ item, index }) {
  const Icon = [HeartPulse, Wind, ShieldCheck][index];
  const [name, tech, problem, work, result] = item;
  return (
    <details>
      <summary>
        <Icon size={34} />
        <small>{jobs[index][0]}</small>
        <h3>{name}</h3>
        <p>{problem}</p>
        <strong>{tech}</strong>
        <b className="flex justify-between">
          Case study <Plus size={20} />
        </b>
      </summary>
      <p>{work}</p>
      <p>{result}</p>
    </details>
  );
}
function tilt(event) {
  const frame = event.currentTarget;
  const bounds = frame.getBoundingClientRect();
  frame.style.setProperty(
    "--pitch",
    (0.5 - (event.clientY - bounds.top) / bounds.height) * 20 + "deg",
  );
  frame.style.setProperty(
    "--yaw",
    ((event.clientX - bounds.left) / bounds.width - 0.5) * 24 + "deg",
  );
}
function resetTilt(event) {
  event.currentTarget.style.removeProperty("--pitch");
  event.currentTarget.style.removeProperty("--yaw");
}
function App() {
  return (
    <>
      <a href="#home" className="sr-only focus:not-sr-only">
        Skip to content
      </a>
      <Header />
      <main>
        <section id="home" className="wrap">
          <div>
            <div className="label">
              <i /> Gen AI Forward Deployed Engineer
            </div>
            <h1>
              Pratyusha
              <br />
              <em>Rudraraju</em>
            </h1>
            <p>
              I build AI systems for the people who use them, from pharmacy
              teams answering coverage questions to banks detecting fraud in
              real time.
            </p>
            <div className="flex gap-3 flex-wrap">
              <a className="pill primary" href="#projects">
                View projects <ArrowDown size={18} />
              </a>
              <a className="pill" href="#experience">
                Experience <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
          <figure
            onPointerMove={tilt}
            onPointerLeave={resetTilt}
            onPointerCancel={resetTilt}
            onPointerUp={(e) => {
              if (e.pointerType === "touch") resetTilt(e);
            }}
          >
            <div className="arch">
              <svg viewBox="0 0 600 600" aria-hidden="true">
                <defs>
                  <linearGradient id="silk" x2="1" y2=".2">
                    <stop stopColor="#0b228e" />
                    <stop offset=".17" stopColor="#2761ff" />
                    <stop offset=".34" stopColor="#94daff" />
                    <stop offset=".56" stopColor="#2257f4" />
                    <stop offset=".77" stopColor="#0927b8" />
                    <stop offset=".93" stopColor="#537fff" />
                    <stop offset="1" stopColor="#1339bb" />
                  </linearGradient>
                </defs>
                <path
                  fill="url(#silk)"
                  d="M42 452 C57 534 478 502 558 310 L558 387 C482 556 59 588 42 515Z"
                />
                <path
                  fill="none"
                  stroke="#bce9ff"
                  strokeWidth="2"
                  d="M42 452 C57 534 478 502 558 310"
                />
                <path
                  fill="none"
                  stroke="#235be6"
                  d="M28 531 C55 609 497 563 574 395"
                />
              </svg>
              <img
                src={portrait}
                draggable={false}
                alt="Pratyusha Rudraraju"
                width="1254"
                height="1254"
              />
            </div>
          </figure>
        </section>
        <div className="band">
          <div className="wrap flex items-center justify-between flex-wrap">
            <small>Worked at</small>
            {jobs.map(([name]) => (
              <b key={name}>{name}</b>
            ))}
          </div>
        </div>
        <Section title="About me">
          <div className="grid md:grid-cols-2 gap-8">
            <h3>
              10+ years across healthcare, public service, banking and retail.
            </h3>
            <div>
              <p>
                I started out building patient portals in Python. Today I sit
                with pharmacists and call-center agents to understand what makes
                a question hard to answer, then build tools to help them check
                the answer themselves.
              </p>
              <p>
                That focus on verification shapes how I evaluate AI. Across my
                retrieval work, hybrid search, query rewriting and reranking
                helped raise answer faithfulness from 0.71 to 0.91.
              </p>
            </div>
          </div>
        </Section>
        <Section title="Skills">
          <div className="grid sm:grid-cols-2 gap-8">
            {skills.map(([title, list]) => (
              <article key={title}>
                <h3>{title}</h3>
                <div className="flex flex-wrap gap-2 mt-4">
                  {list.split(", ").map((s) => (
                    <span className="tag" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Section>
        <Section title="Experience">
          {jobs.map(([company, role, date, text]) => (
            <article className="job" key={company}>
              <small>{date}</small>
              <div>
                <h3>{company}</h3>
                <strong>{role}</strong>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </Section>
        <Section title="Projects">
          <div className="grid lg:grid-cols-3 items-start gap-4">
            {projects.map((item, i) => (
              <Project key={item[0]} item={item} index={i} />
            ))}
          </div>
        </Section>
        <Section title="Education">
          <div className="flex gap-5">
            <GraduationCap size={40} className="shrink-0 text-blue-700" />
            <div>
              <h3>B.Tech, Computer Science &amp; Engineering</h3>
              <p>GITAM University · Hyderabad · 2015</p>
            </div>
          </div>
        </Section>
      </main>
      <footer id="contact">
        <div className="wrap">
          <h2>Get in touch.</h2>
          <a href={"mailto:" + email}>{email} ↗</a>
          <div className="flex gap-6 mt-10">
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
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
