import React from "react";
import "./Skills.css";
import { motion } from "framer-motion";

function Skills() {

  const skills = {
    "AI / Machine Learning": [
      "Generative AI",
      "LLM Fine-Tuning",
      "Hybrid RAG",
      "LangChain",
      "HuggingFace",
      "Sentence-BERT"
    ],

    "Full Stack Development": [
      "React.js",
      "Node.js",
      "Express.js",
      "Flask",
      "HTML",
      "CSS",
      "JavaScript"
    ],

    "Programming Languages": [
      "Python",
      "Java",
      "C",
      "C++",
      "SQL"
    ],

    "Tools & Databases": [
      "FAISS",
      "MySQL",
      "SQLite",
      "Git",
      "GitHub",
      "VS Code"
    ]
  };

  return (
    <section id="skills" className="skills">

      <motion.div
        className="skills-container"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >

        <h2 className="section-title">Skills</h2>

        <div className="skills-grid">

          {Object.keys(skills).map((category, index) => (

            <motion.div
              className="skill-card"
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >

              <h3>{category}</h3>

              <ul>
                {skills[category].map((skill, i) => (
                  <li key={i}>{skill}</li>
                ))}
              </ul>

            </motion.div>

          ))}

        </div>

      </motion.div>

    </section>
  );
}

export default Skills;
