"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Database,
  GitBranch,
  GraduationCap,
  Link2,
  Mail,
  Menu,
  Sparkles,
  X,
  FileDown,
  ExternalLink,
  Trophy,
  ChartNoAxesCombined,
  Cpu,
} from "lucide-react";

const projects = [
  {
    number: "01",
    category: "DEMAND FORECASTING · MLOPS",
    title: "SmartDemand AI",
    description:
      "An end-to-end demand forecasting and MLOps solution. Evaluated XGBoost across 913,000 historical sales observations and automated model testing and deployment workflows.",
    stack: ["Python", "XGBoost", "FastAPI", "Docker", "AWS", "MLflow"],
    github: "https://github.com/nitin28061999/SmartDemand-AI",
    live: "",
    icon: ChartNoAxesCombined,
    accent: "violet",
  },
  {
    number: "02",
    category: "MACHINE LEARNING · MLOPS",
    title: "Breast Cancer Screening MLOps",
    description:
      "A reproducible ML pipeline that tests and retrains four classifiers, selects a champion through cross-validation quality gates, and publishes model scores.",
    stack: ["Python", "Scikit-learn", "MLflow", "GitHub Actions", "GitHub Pages"],
    github: "https://github.com/nitin28061999/medical-mlops",
    live: "",
    icon: BrainCircuit,
    accent: "pink",
  },
  {
    number: "03",
    category: "GENERATIVE AI · DATA ANALYTICS",
    title: "AI Data Analyst",
    description:
      "A natural-language analytics agent that routes questions to Pandas tools. Improved query execution accuracy from 60% to 80% on a custom 20-question benchmark.",
    stack: ["Python", "LangGraph", "LangChain", "Google Gemini", "Langbase", "Pandas"],
    github: "https://github.com/nitin28061999/AI_DATA_ANALYST",
    live: "",
    icon: ChartNoAxesCombined,
    accent: "cyan",
  },
  {
    number: "04",
    category: "ENTERPRISE AI · RAG",
    title: "Enterprise GPT",
    description:
      "A document knowledge assistant with retrieval-augmented generation, semantic retrieval, citation-backed answers, JWT authentication, and role-based access control.",
    stack: ["Python", "FastAPI", "Next.js", "ChromaDB", "Google Gemini", "Supabase", "Redis"],
    github: "https://github.com/nitin28061999/infosys-enterprise-gpt",
    live: "https://infosys-enterprise-gpt-eight.vercel.app",
    icon: BrainCircuit,
    accent: "orange",
  },
  {
    number: "05",
    category: "RECOMMENDER SYSTEMS · MACHINE LEARNING",
    title: "CineMatch",
    description:
      "A hybrid movie recommendation system comparing popularity, content-based, ALS, ItemKNN, and hybrid ranking models on a chronological evaluation split.",
    stack: ["Python", "ALS", "ItemKNN", "MovieLens", "FastAPI", "Streamlit"],
    github: "https://github.com/nitin28061999/movie-recsys",
    live: "",
    icon: Sparkles,
    accent: "green",
  },
  {
    number: "06",
    category: "GENERATIVE AI · FULL STACK",
    title: "LearnLoop AI",
    description:
      "An adaptive learning platform with diagnostic assessments, AI-generated questions, answer evaluation, misconception detection, mastery tracking, and spaced repetition.",
    stack: ["TypeScript", "Next.js", "FastAPI", "Google Gemini", "Supabase PostgreSQL"],
    github: "https://github.com/nitin28061999/LearnLoop-AI",
    live: "",
    icon: GraduationCap,
    accent: "pink",
  },
];

const skillGroups = [
  {
    title: "Data Analytics",
    icon: Database,
    skills: ["Python", "SQL", "PostgreSQL", "MySQL", "Pandas", "NumPy", "Excel", "Power BI", "Tableau", "EDA", "Statistics"],
  },
  {
    title: "AI & Machine Learning",
    icon: BrainCircuit,
    skills: ["Machine Learning", "Deep Learning", "Generative AI", "RAG", "LangChain", "LangGraph", "ChromaDB", "Scikit-learn", "PyTorch"],
  },
  {
    title: "Development & Tools",
    icon: Code2,
    skills: ["FastAPI", "Next.js", "Streamlit", "Git", "GitHub", "Docker", "Supabase", "Azure", "Google Colab", "VS Code"],
  },
];

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="min-h-screen overflow-hidden">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="site-header">
        <nav className="nav-shell">
          <a href="#home" className="brand" onClick={closeMenu}>
            <span className="brand-mark">N</span>
            <span>NITIN<span className="brand-dot">.</span></span>
          </a>

          <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
            {[
              ["About", "#about"],
              ["Skills", "#skills"],
              ["Projects", "#projects"],
              ["Experience", "#experience"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a href={href} key={label} onClick={closeMenu}>
                {label}
              </a>
            ))}
            <a
              className="nav-cta"
              href="https://github.com/nitin28061999"
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
            >
              GitHub <ArrowUpRight size={15} />
            </a>
          </div>

          <button
            className="menu-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>
      </header>

      <section id="home" className="hero section-shell">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={reveal}
          transition={{ duration: 0.7 }}
          className="hero-content"
        >
          <div className="availability">
            <span className="availability-dot" />
            OPEN TO OPPORTUNITIES
          </div>

          <p className="eyebrow">HELLO, I&apos;M</p>
          <h1>
            Nitin
            <br />
            <span className="gradient-text">Gupta.</span>
          </h1>

          <h2 className="hero-role">
            Data Analyst <span>/</span> AI Engineer
          </h2>

          <p className="hero-description">
            I turn data into decisions and ideas into intelligent products.
            Interested in building useful solutions across analytics,
            machine learning, and generative AI.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="button button-primary">
              Explore my work <ArrowRight size={17} />
            </a>
            <a
              href="/Nitin-Gupta-CV.pdf"
              download="Nitin-Gupta-CV.pdf"
              className="button button-secondary"
            >
              <FileDown size={17} /> Download CV
            </a>
          </div>

          <div className="hero-socials">
            <a href="https://github.com/nitin28061999" target="_blank" rel="noreferrer" aria-label="GitHub">
              <GitBranch size={19} />
            </a>
            <a href="https://linkedin.com/in/nitin-gupta-850a421b4" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Link2 size={19} />
            </a>
            <a href="mailto:nitin28061999@gmail.com" aria-label="Email">
              <Mail size={19} />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.88, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
        >
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-core">
            <div className="core-glow" />
            <BrainCircuit size={88} strokeWidth={1.1} />
            <span className="core-caption">DATA × INTELLIGENCE</span>
          </div>
          <div className="floating-chip chip-python">
            <span className="chip-symbol">Py</span> Python
          </div>
          <div className="floating-chip chip-ai">
            <Sparkles size={15} /> Generative AI
          </div>
          <div className="floating-chip chip-sql">
            <Database size={15} /> SQL
          </div>
          <div className="floating-chip chip-ml">
            <Cpu size={15} /> Machine Learning
          </div>
          <div className="visual-label">BUILD · ANALYZE · INNOVATE</div>
        </motion.div>

        <a href="#about" className="scroll-indicator">
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={15} />
        </a>
      </section>

      <section id="about" className="section-shell section-block">
        <div className="section-heading">
          <span className="section-index">01 / ABOUT</span>
          <h2>
            Curious by nature.
            <br />
            <span className="muted-heading">Driven by problems.</span>
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-copy">
            <p className="large-copy">
              I&apos;m an aspiring <span className="text-accent">Data Analyst and AI Engineer</span> with an engineering background and a strong interest in turning complex problems into practical technology.
            </p>
            <p>
              My work spans analytical problem-solving, data preparation,
              machine learning, and AI application development. I enjoy
              exploring the full journey — from understanding raw data to
              building solutions people can actually use.
            </p>
            <p>
              I&apos;m continuously learning, experimenting, and building
              projects that strengthen my understanding of real-world
              engineering and analytics workflows.
            </p>
            <a
              href="https://github.com/nitin28061999"
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              More about my work <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="about-facts">
            <div className="fact-card">
              <GraduationCap size={22} />
              <div>
                <span className="fact-label">EDUCATION</span>
                <strong>B.Tech — Electronics & Communication</strong>
                <small>MANIT Bhopal</small>
              </div>
            </div>
            <div className="fact-card">
              <ChartNoAxesCombined size={22} />
              <div>
                <span className="fact-label">FOCUS AREAS</span>
                <strong>Analytics & Intelligent Systems</strong>
                <small>Data · ML · Generative AI</small>
              </div>
            </div>
            <div className="fact-card">
              <Sparkles size={22} />
              <div>
                <span className="fact-label">LEARNING</span>
                <strong>Data Analytics Training</strong>
                <small>AlmaBetter</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="section-shell section-block">
        <div className="section-heading">
          <span className="section-index">02 / TOOLKIT</span>
          <h2>
            Skills & <span className="muted-heading">technologies.</span>
          </h2>
          <p className="section-description">
            A growing toolkit for extracting insights, training models, and
            building intelligent applications.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={group.title}
                className="skill-card"
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
              >
                <div className="skill-card-heading">
                  <span className="skill-icon"><Icon size={21} /></span>
                  <h3>{group.title}</h3>
                </div>
                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section id="projects" className="section-shell section-block">
        <div className="section-heading project-heading">
          <div>
            <span className="section-index">03 / SELECTED WORK</span>
            <h2>
              Things I&apos;ve <span className="muted-heading">built.</span>
            </h2>
          </div>
          <a
            href="https://github.com/nitin28061999"
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            All repositories <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.article
                key={project.number}
                className={`project-card accent-${project.accent}`}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: (index % 2) * 0.12 }}
              >
                <div className="project-topline">
                  <span>{project.number} / PROJECT</span>
                  <Icon size={23} />
                </div>
                <span className="project-category">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-stack">
                  {project.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noreferrer">
                    <GitBranch size={16} /> Source code <ArrowUpRight size={14} />
                  </a>
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noreferrer">
                      Live demo <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section id="experience" className="section-shell section-block">
        <div className="section-heading">
          <span className="section-index">04 / EXPERIENCE</span>
          <h2>
            The path <span className="muted-heading">so far.</span>
          </h2>
        </div>

        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-marker"><BriefcaseBusiness size={18} /></div>
            <div className="timeline-content">
              <div className="timeline-meta">
                <span>MAR 2022 — JUL 2026</span>
                <span className="timeline-type">EXPERIENCE</span>
              </div>
              <h3>Esports Analyst</h3>
              <h4>Team XSpark · BGMI Esports</h4>
              <p>
                Worked in a competitive esports environment, contributing
                analytical thinking, performance review, strategic
                observations, and team-oriented problem-solving.
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-marker"><GraduationCap size={18} /></div>
            <div className="timeline-content">
              <div className="timeline-meta">
                <span>ENGINEERING</span>
                <span className="timeline-type">EDUCATION</span>
              </div>
              <h3>B.Tech — Electronics & Communication Engineering</h3>
              <h4>Maulana Azad National Institute of Technology, Bhopal</h4>
              <p>
                Engineering foundation in analytical reasoning,
                mathematics, and technical problem-solving.
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-marker"><Sparkles size={18} /></div>
            <div className="timeline-content">
              <div className="timeline-meta">
                <span>DATA ANALYTICS</span>
                <span className="timeline-type">CERTIFICATION / TRAINING</span>
              </div>
              <h3>Data Analyst Program</h3>
              <h4>AlmaBetter</h4>
              <p>
                Focused learning in data analytics, Python, SQL,
                visualization, and applied analytical projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell section-block">
        <div className="section-heading">
          <span className="section-index">05 / HIGHLIGHTS</span>
          <h2>
            Milestones & <span className="muted-heading">recognition.</span>
          </h2>
        </div>
        <div className="achievement-grid">
          <div className="achievement-card">
            <Trophy size={23} />
            <strong>JEE Main</strong>
            <span>All India Rank 13,153</span>
          </div>
          <div className="achievement-card">
            <GraduationCap size={23} />
            <strong>NTSE</strong>
            <span>Cleared two selection stages</span>
          </div>
          <div className="achievement-card">
            <Sparkles size={23} />
            <strong>Class 10 Boards</strong>
            <span>District top-10 position</span>
          </div>
        </div>
      </section>

      <section id="contact" className="section-shell contact-section">
        <span className="section-index">06 / WHAT&apos;S NEXT?</span>
        <div className="contact-glow" />
        <h2>
          Have an interesting
          <br />
          <span className="gradient-text">problem to solve?</span>
        </h2>
        <p>
          I&apos;m interested in opportunities where data, technology, and
          creative problem-solving come together. Let&apos;s connect.
        </p>
        <div className="contact-actions">
          <a
            href="mailto:nitin28061999@gmail.com"
            className="button button-primary"
          >
            <Mail size={17} /> Email me
          </a>
          <a
            href="https://linkedin.com/in/nitin-gupta-850a421b4"
            target="_blank"
            rel="noreferrer"
            className="button button-secondary"
          >
            <Link2 size={17} /> LinkedIn
          </a>
        </div>
      </section>

      <footer className="footer section-shell">
        <a href="#home" className="brand">
          <span className="brand-mark">N</span>
          <span>NITIN<span className="brand-dot">.</span></span>
        </a>
        <span>Designed & built by Nitin Gupta</span>
        <a href="#home" className="back-top">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}



