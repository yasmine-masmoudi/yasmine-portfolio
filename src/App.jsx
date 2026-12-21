import { useState } from "react";
import {
  Menu,
  X,
  ArrowUpRight,
  Mail,
  BrainCircuit,
  Code2,
  Database,
  Layers,
  GraduationCap,
} from "lucide-react";

import profile from "./images/profile.png";
import "./App.css";

const projects = [
  {
    title: "Multimodal Fake News Detection",
    type: "DEEP LEARNING · BACHELOR'S FINAL-YEAR PROJECT",
    description:
      "Research project proposing a new multimodal Deep Learning architecture combining BERT for text and Vision Transformer (ViT) for images. A Variational Autoencoder (VAE) learns a shared latent representation before real/fake classification.",
    tech: [
      "Python",
      "BERT",
      "Vision Transformer (ViT)",
      "VAE",
      "TensorFlow",
      "PyTorch",
      "Transformers",
      "Google Colab",
    ],
  },
  {
    title: "EduGuard – Student Early Warning System",
    type: "MACHINE LEARNING",
    description:
      "A student risk prediction system using Random Forest classification and K-Means clustering to identify student risk profiles and support early intervention.",
    tech: ["Python", "Scikit-learn", "Pandas", "Random Forest", "K-Means"],
  },
  {
    title: "B2PRO – Artisan & Client Marketplace",
    type: "ANDROID APPLICATION · COLLABORATIVE PROJECT",
    description:
      "Collaborative Android application developed with Chaima to connect customers with artisans in Tunisia. Includes service requests, request tracking, real-time messaging, reviews, favorites and a professional equipment marketplace.",
    tech: [
      "Java",
      "Android Studio",
      "XML",
      "Firebase Authentication",
      "Cloud Firestore",
    ],
  },
  {
    title: "ERP Finance Module",
    type: "WEB DEVELOPMENT · PFA",
    description:
      "Development of a Finance module for an ERP application, combining backend services and modern web interfaces.",
    tech: ["Django", "React", "Vite"],
  },
  {
    title: "System Monitoring & Visualization",
    type: "MONITORING & DATA VISUALIZATION",
    description:
      "Monitoring system metrics with Prometheus and creating Grafana dashboards.",
    tech: ["Prometheus", "Grafana", "Docker"],
  },
  {
    title: "Olive Cooperative Management",
    type: "FULL-STACK DEVELOPMENT",
    description:
      "A collaborative web platform designed to support olive collection cooperative management.",
    tech: ["Spring Boot", "Angular", "Firebase"],
  },
  {
    title: "StudentHub – Student Management App",
    type: "ANDROID APPLICATION",
    description:
      "An Android application helping students manage subjects, academic tasks, profiles and daily university activities.",
    tech: ["Java", "Android Studio", "XML", "SQLite"],
  },
  {
    title: "Training Center Management System",
    type: "BACKEND DEVELOPMENT · SUMMER INTERNSHIP",
    description:
      "A collaborative application developed during a two-month internship to manage trainee registrations, trainers, training rooms and session schedules. My contribution focused on backend development.",
    tech: ["Java", "Spring Boot"],
  },
];

const skillGroups = [
  {
    icon: BrainCircuit,
    title: "AI & Data Science",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "Data Analysis",
      "Classification",
      "Clustering",
    ],
  },
  {
    icon: Code2,
    title: "Programming & Development",
    skills: [
      "Python",
      "Java",
      "C",
      "React",
      "Django",
      "Spring Boot",
      "JavaScript",
    ],
  },
  {
    icon: Database,
    title: "Databases",
    skills: ["MySQL", "PostgreSQL", "SQLite", "MongoDB", "Firebase"],
  },
  {
    icon: Layers,
    title: "Tools & Technologies",
    skills: [
      "Git & GitHub",
      "Docker",
      "Docker Compose",
      "Grafana",
      "Prometheus",
      "UML",
    ],
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">
      <header className="navbar">
        <a href="#home" className="logo">
          YM<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {["Home", "About", "Projects", "Skills", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
              {item}
            </a>
          ))}
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section className="hero section" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="dot" />
              COMPUTER ENGINEERING STUDENT · ISIMS
            </div>

            <p className="eyebrow">HELLO, I'M YASMINE MASMOUDI</p>

            <h1>
              Turning ideas into
              <br />
              <span>digital solutions.</span>
            </h1>

            <p className="hero-description">
              Interested in Artificial Intelligence, Data Science and Software
              Engineering. Passionate about creating useful technologies and
              solving real-world problems.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="btn-primary">
                Explore My Work <ArrowUpRight size={17} />
              </a>

              <a href="#contact" className="btn-outline">
                Get In Touch
              </a>
            </div>

            <div className="social-links">
              <a
                href="https://github.com/yasmine-masmoudi"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Code2 size={18} /> GitHub
              </a>

              <a
                href="https://linkedin.com/in/masmoudi-yasmine"
                target="_blank"
                rel="noopener noreferrer"
              >
                <ArrowUpRight size={18} /> LinkedIn
              </a>

              <a href="mailto:yasminemasmoudi53@gmail.com">
                <Mail size={18} /> Email
              </a>
            </div>
          </div>

          <div className="hero-art">
            <div className="profile-glow"></div>

            <img
              src={profile}
              alt="Yasmine Masmoudi"
              className="profile-photo"
            />

            <div className="floating-tag tag-one">AI & Data Science</div>

            <div className="floating-tag tag-two">Web Development</div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section about" id="about">
          <div className="section-title">
            <p className="eyebrow">GET TO KNOW ME</p>
            <h2>
              About <span>Me</span>
            </h2>
          </div>

          <div className="about-grid">
            <div className="about-text">
              <p>
                I am a Computer Engineering student at the Higher Institute of
                Computer Science and Multimedia of Sfax (ISIMS), specializing in
                Web Technologies and Multimedia.
              </p>

              <p>
                With a Bachelor's degree in Data Analysis and Big Data, I am
                particularly interested in Artificial Intelligence, Machine
                Learning and software development.
              </p>

              <p>
                I enjoy working on technical projects, exploring emerging
                technologies and developing practical solutions through
                collaboration and continuous learning.
              </p>
            </div>

            <div className="education-card">
              <GraduationCap size={30} />
              <span className="card-label">CURRENT EDUCATION</span>
              <h3>Computer Engineering Degree</h3>
              <p>Web Technologies & Multimedia</p>
              <span className="education-place">ISIMS · Sfax, Tunisia</span>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section projects" id="projects">
          <div className="section-title">
            <p className="eyebrow">WHAT I'VE BEEN WORKING ON</p>
            <h2>
              Selected <span>Projects</span>
            </h2>
            <p className="section-subtitle">
              Academic and technical projects reflecting my interests and
              skills.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.title}>
                <div className="project-top">
                  <span>PROJECT / 0{index + 1}</span>
                  <ArrowUpRight size={21} />
                </div>

                <p className="project-type">{project.type}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="tech-list">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section className="section skills" id="skills">
          <div className="section-title">
            <p className="eyebrow">MY TOOLKIT</p>
            <h2>
              Technical <span>Skills</span>
            </h2>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group) => {
              const Icon = group.icon;

              return (
                <article className="skill-card" key={group.title}>
                  <Icon size={27} />
                  <h3>{group.title}</h3>

                  <div className="skill-tags">
                    {group.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ACTIVITIES */}
        <section className="section activities" id="activities">
          <div className="section-title">
            <p className="eyebrow">LEARNING BEYOND THE CLASSROOM</p>
            <h2>
              Workshops & <span>Activities</span>
            </h2>
          </div>

          <div className="activity">
            <span className="activity-year">BIOVANCE</span>
            <div>
              <h3>Artificial Intelligence in Healthcare</h3>
              <p>Deep Learning workshop and AI applications in healthcare.</p>
              <small>IEEE EMBS IIT Student Branch</small>
            </div>
          </div>

          <div className="activity">
            <span className="activity-year">2025</span>
            <div>
              <h3>Competitive Programming Hackathon</h3>
              <p>
                Participation in a 24-hour competitive programming hackathon.
              </p>
              <small>National Engineering School of Sfax</small>
            </div>
          </div>

          <div className="activity">
            <span className="activity-year">2024</span>
            <div>
              <h3>Industry 4.0 & Education Hackathon</h3>
              <p>
                Exploring emerging technologies in educational environments.
              </p>
              <small>ISIMS · Club MTC ISIMS</small>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact section" id="contact">
          <p className="eyebrow">LET'S CONNECT</p>

          <h2>
            Have an idea? Let's make it <span>happen.</span>
          </h2>

          <p>
            Open to learning opportunities, international collaboration and
            meaningful conversations about technology.
          </p>

          <a href="mailto:yasminemasmoudi53@gmail.com" className="btn-primary">
            Get In Touch <ArrowUpRight size={18} />
          </a>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="logo">
          YM<span>.</span>
        </a>

        <p>© {new Date().getFullYear()} Yasmine Masmoudi</p>

        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
