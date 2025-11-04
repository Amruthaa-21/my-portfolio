import React, { useState, useEffect, useRef } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";

// ---------- SAMPLE DATA (replace with your own) ----------
const PROJECTS = [
  {
    id: 1,
    title: "Portfolio Website",
    desc: "This site — built with React, Tailwind and Framer Motion.",
    tech: ["React", "Tailwind", "Framer Motion"],
    repo: "#",
    live: "#",
  },
  {
    id: 2,
    title: "E‑commerce UI",
    desc: "A minimal shopping UI with product filters and cart state.",
    tech: ["React", "Context API", "LocalStorage"],
    repo: "#",
    live: "#",
  },
];

// ---------- PAGE TRANSITION VARS ----------
const pageVariants = {
  initial: { opacity: 0, y: 10 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -10 },
};
const pageTransition = { duration: 0.35, ease: "easeOut" };

// ---------- NAVBAR ----------
function Navbar({ dark, toggleDark }) {
  return (
    <nav className="w-full py-4 px-6 flex items-center justify-between sticky top-0 backdrop-blur bg-white/60 dark:bg-gray-900/60 z-40">
      <Link to="/" className="font-semibold text-lg">Amrutha</Link>
      <div className="flex items-center gap-4">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/projects">Projects</NavLink>
        <NavLink to="/skills">Skills</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <button onClick={toggleDark} aria-label="toggle theme" className="px-3 py-1 rounded-md border">
          {dark ? "🌙" : "☀️"}
        </button>
      </div>
    </nav>
  );
}
function NavLink({ to, children }) {
  return (
    <Link to={to} className="text-sm hover:underline">
      {children}
    </Link>
  );
}

// ---------- HOME ----------
function Home() {
  return (
    <motion.main initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition} className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-4xl md:text-5xl font-extrabold">Hi — I&apos;m Amrutha.</h1>
      <p className="mt-4 text-lg text-muted-foreground">Final-year CS student. I build focused UIs, tiny backend things, and projects that don&apos;t pretend to be full-stack but are actually useful.</p>

      <div className="mt-8 flex gap-3">
        <Link to="/projects" className="px-4 py-2 rounded-md border">See projects</Link>
        <a href="#contact" className="px-4 py-2 rounded-md bg-black text-white dark:bg-white dark:text-black">Contact me</a>
      </div>

      <section className="mt-12">
        <h3 className="text-2xl font-semibold">Featured project</h3>
        <article className="mt-4 p-4 border rounded-md">
          <h4 className="font-semibold">Portfolio (this)</h4>
          <p className="text-sm mt-2">Built with React + Tailwind. Lightweight, responsive, and made to be edited fast. Deploy with Vercel or Netlify.</p>
        </article>
      </section>
    </motion.main>
  );
}

// ---------- ABOUT ----------
function About() {
  return (
    <motion.div initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition} className="max-w-3xl mx-auto px-6 py-16">
      <h2 className="text-3xl font-bold">About</h2>
      <p className="mt-4 text-lg">I&apos;m a final-year Computer Science student who likes building clear, functional interfaces and learning new stacks. I care about readable code and good UX.</p>

      <div className="mt-6">
        <h3 className="font-semibold">Quick facts</h3>
        <ul className="mt-2 list-disc ml-6 text-sm text-muted-foreground">
          <li>Prefer Tailwind for speed and consistency.</li>
          <li>Work well with React + small backend APIs.</li>
          <li>Always learning: recently practicing web dev and system design for placements.</li>
        </ul>
      </div>
    </motion.div>
  );
}

// ---------- PROJECTS ----------
function Projects() {
  return (
    <motion.div initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition} className="max-w-5xl mx-auto px-6 py-16">
      <h2 className="text-3xl font-bold">Projects</h2>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROJECTS.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </motion.div>
  );
}
function ProjectCard({ project }) {
  return (
    <motion.article whileHover={{ y: -6 }} className="p-4 border rounded-md">
      <h4 className="font-semibold">{project.title}</h4>
      <p className="text-sm mt-2">{project.desc}</p>
      <div className="mt-3 flex flex-wrap gap-2 text-xs">
        {project.tech.map((t) => (
          <span key={t} className="px-2 py-1 border rounded">{t}</span>
        ))}
      </div>
      <div className="mt-3 flex gap-2 text-sm">
        <a href={project.repo} className="underline" target="_blank" rel="noreferrer">Repo</a>
        <a href={project.live} className="underline" target="_blank" rel="noreferrer">Live</a>
      </div>
    </motion.article>
  );
}

// ---------- SKILLS ----------
function Skills() {
  const skills = ["Java", "JavaScript", "React", "Node.js", "SQL", "Git"];
  return (
    <motion.div initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition} className="max-w-3xl mx-auto px-6 py-16">
      <h2 className="text-3xl font-bold">Skills</h2>
      <div className="mt-4 flex flex-wrap gap-3">
        {skills.map((s) => (
          <span key={s} className="px-3 py-2 border rounded-full text-sm">{s}</span>
        ))}
      </div>
      <div className="mt-6">
        <h3 className="font-semibold">Resume</h3>
        <a href="#" className="mt-2 inline-block px-4 py-2 border rounded">Download PDF</a>
      </div>
    </motion.div>
  );
}

// ---------- CONTACT ----------
function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState(null);

  const sendEmail = (e) => {
    e.preventDefault();
    // Replace the serviceID, templateID and userID with your EmailJS values
    emailjs
      .sendForm("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", formRef.current, "YOUR_PUBLIC_KEY")
      .then(
        (result) => {
          setStatus({ ok: true, msg: "Message sent — I will get back soon." });
          formRef.current.reset();
        },
        (error) => {
          setStatus({ ok: false, msg: "Failed to send. Try again or email directly." });
        }
      );
  };

  return (
    <motion.div initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition} className="max-w-2xl mx-auto px-6 py-16" id="contact">
      <h2 className="text-3xl font-bold">Contact</h2>
      <p className="mt-2 text-sm text-muted-foreground">Shoot me a message — professional, project offers, or just memes.</p>

      <form ref={formRef} onSubmit={sendEmail} className="mt-6 grid gap-3">
        <input name="from_name" placeholder="Your name" required className="px-3 py-2 border rounded" />
        <input name="reply_to" type="email" placeholder="Your email" required className="px-3 py-2 border rounded" />
        <textarea name="message" placeholder="Message" required rows={5} className="px-3 py-2 border rounded" />
        <button type="submit" className="px-4 py-2 rounded-md bg-black text-white dark:bg-white dark:text-black">Send</button>
      </form>

      {status && (
        <p className={`mt-3 ${status.ok ? "text-green-600" : "text-red-600"}`}>{status.msg}</p>
      )}

      <div className="mt-6 text-sm">
        <p>Or find me on:</p>
        <div className="flex gap-3 mt-2">
          <a href="#" className="underline">LinkedIn</a>
          <a href="#" className="underline">Github</a>
          <a href="#" className="underline">Twitter</a>
        </div>
      </div>
    </motion.div>
  );
}

// ---------- FOOTER ----------
function Footer() {
  return (
    <footer className="w-full py-8 px-6 text-center text-sm border-t">
      © {new Date().getFullYear()} Amrutha — Built with React.
    </footer>
  );
}

// ---------- ROUTER WRAPPER (handles AnimatePresence) ----------
function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait" initial={false} exitBeforeEnter>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </AnimatePresence>
  );
}

// ---------- APP ----------
export default function App() {
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem("theme") === "dark";
    } catch (e) {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch (e) {}
  }, [dark]);

  return (
    <Router>
      <div className="min-h-screen bg-white dark:bg-gray-900 text-black dark:text-white transition-colors">
        <Navbar dark={dark} toggleDark={() => setDark((s) => !s)} />
        <AnimatedRoutes />
        <Footer />
      </div>
    </Router>
  );
}
    