import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="logo">Amrutha Dodamani</h1>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/projects">Projects</Link></li>
        <li><Link to="/skills">Skills</Link></li>
        <li><Link to="/experience">Experience</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
}

function Home() {
  return (
    <section className="home">
      <h2>Hey, I’m <span>Amrutha</span> 👋</h2>
      <p>
        A passionate software engineering student who loves coding, solving problems, 
        and building beautiful, functional applications. Always eager to learn, grow, 
        and make an impact in tech.
      </p>
      <div className="btn-group">
        <Link to="/projects" className="btn">See My Work</Link>
        <Link to="/contact" className="btn btn-outline">Get in Touch</Link>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="content">
      <h2>About Me</h2>
      <p>
        I’m a final-year B.Tech Computer Science student at Jain (Deemed-to-be) University, Bengaluru. 
        I enjoy exploring new technologies and working on projects that challenge me to think critically 
        and creatively.
      </p>
      <p>
        My current focus areas include frontend development, full-stack projects, and cloud computing fundamentals.
      </p>
    </section>
  );
}

function Projects() {
  const projects = [
    {
      name: "Nike Website Clone (Full Stack)",
      desc: "Developed a full-featured Nike e-commerce clone with authentication, product catalog, and cart functionality using HTML, CSS, JavaScript, and backend integration."
    },
    {
      name: "Sudoku Solver (Java)",
      desc: "Implemented a backtracking algorithm in Java to efficiently solve any 9x9 Sudoku puzzle."
    },
    {
      name: "Bank Management System",
      desc: "Created a console-based banking system in Java with a MySQL backend for account management and transaction tracking."
    }
  ];

  return (
    <section className="content">
      <h2>Projects</h2>
      <div className="projects-grid">
        {projects.map((p, i) => (
          <div key={i} className="project-card">
            <h3>{p.name}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  const skills = [
    "Java", "HTML", "CSS", "JavaScript", "SQL", "MySQL", "AWS (Basics)", "Linux", "OOPs", "Problem Solving"
  ];

  return (
    <section className="content">
      <h2>Skills</h2>
      <ul className="skills-list">
        {skills.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
    </section>
  );
}

function Experience() {
  return (
    <section className="content">
      <h2>Experience</h2>
      <div className="experience-card">
        <h3>Web Developer Intern</h3>
        <p className="company">Thinqtechno Systems Pvt. Ltd — Bagalkot, Karnataka</p>
        <p className="duration">Jun–Jul 2024</p>
        <ul>
          <li>Assisted in frontend development and optimization of a web application.</li>
          <li>Collaborated with the design team to implement responsive layouts using HTML and CSS.</li>
        </ul>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="content">
      <h2>Contact Me</h2>
      <p>If you'd like to connect for opportunities, collaborations, or just to say hi — feel free to reach out!</p>
      <ul className="contact-list">
        <li>📧 <a href="mailto:dodamaniamrutha@gmail.com">dodamaniamrutha@gmail.com</a></li>
        <li>📱 +91 8310799808</li>
        <li>💼 <a href="https://www.linkedin.com/in/amrutha-dodamani-99b0a9256" target="_blank" rel="noreferrer">LinkedIn</a></li>
      </ul>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Amrutha Dodamani — Built with React 💜</p>
    </footer>
  );
}

export default function App() {
  return (
    <Router>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}
