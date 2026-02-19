import React from "react";
import "./Experience.css";
import { motion } from "framer-motion";

function Experience() {

  const experienceData = [
    {
      role: "Research Intern – Generative AI & NLP",
      company: "DRDO – CEMILAC, Bengaluru",
      duration: "Aug 2025 – Feb 2026",
      points: [
        "Developed Hybrid Retrieval-Augmented Generation (RAG) systems using LangChain, FAISS, and HuggingFace.",
        "Built embedding pipelines using Sentence-BERT for aerospace certification document retrieval.",
        "Improved retrieval accuracy and reduced hallucinations using contextual generation techniques.",
        "Worked with Large Language Models (LLMs) and fine-tuned models for domain-specific tasks."
      ]
    },
    {
      role: "Front End Web Development Intern",
      company: "IBM SkillsBuild – Edunet Foundation",
      duration: "Aug 2025 – Oct 2025",
      points: [
        "Built responsive web applications using HTML, CSS, and JavaScript.",
        "Integrated external APIs for dynamic content retrieval.",
        "Implemented client-side storage and interactive UI components."
      ]
    },
    {
      role: "AI & Cloud Technologies Intern",
      company: "IBM SkillsBuild – Edunet Foundation",
      duration: "Jul 2025 – Aug 2025",
      points: [
        "Developed AgroBotAI using React and Flask.",
        "Implemented multilingual NLP and semantic search.",
        "Integrated AI models for intelligent farming assistance."
      ]
    }
  ];

  return (
    <section id="experience" className="experience">

      <div className="experience-container">

        <motion.h2
          className="section-title"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          Experience
        </motion.h2>

        {experienceData.map((exp, index) => (

          <motion.div
            className="experience-card"
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >

            <h3>{exp.role}</h3>

            <h4>{exp.company}</h4>

            <span className="duration">{exp.duration}</span>

            <ul>
              {exp.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>

          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default Experience;
