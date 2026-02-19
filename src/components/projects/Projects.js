import React from "react";
import "./Projects.css";
import { motion } from "framer-motion";

function Projects() {

  const projects = [
    {
      title: "Hybrid RAG System (DRDO)",
      description:
        "Built a Hybrid Retrieval-Augmented Generation system using LangChain, FAISS, and HuggingFace for aerospace document question answering.",
      tech: ["Python", "LangChain", "FAISS", "LLM", "HuggingFace"],
      github: "https://github.com/chandu0580"
    },
    {
      title: "AgroBotAI",
      description:
        "AI-powered smart farming assistant with multilingual NLP and semantic search using React and Flask.",
      tech: ["React", "Flask", "AI", "NLP", "FAISS"],
      github: "https://github.com/chandu0580"
    },
    {
      title: "Secure Banking System (.NET)",
      description:
        "Developed secure banking and transaction management system with authentication and dashboard.",
      tech: [".NET", "C#", "SQL Server", "ASP.NET"],
      github: "https://github.com/chandu0580"
    },
    {
      title: "Expense Tracker",
      description:
        "Full-stack expense tracking application with authentication and real-time dashboard.",
      tech: ["React", "Node.js", "Express", "SQLite"],
      github: "https://github.com/chandu0580"
    }
  ];

  return (
    <section id="projects" className="projects">

      <div className="projects-container">

        <motion.h2
          className="section-title"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          Projects
        </motion.h2>

        <div className="projects-grid">

          {projects.map((project, index) => (

            <motion.div
              className="project-card"
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="tech-stack">
                {project.tech.map((tech, i) => (
                  <span key={i}>{tech}</span>
                ))}
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="github-btn"
              >
                View Code
              </a>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Projects;
