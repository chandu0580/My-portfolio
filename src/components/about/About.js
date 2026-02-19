import React from "react";
import "./About.css";
import { motion } from "framer-motion";

function About() {
  return (
    <section id="about" className="about">

      <motion.div
        className="about-container"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >

        <h2 className="section-title">About Me</h2>

        <p>
          I am an MCA student at CMR University with strong expertise in
          Generative AI, Full Stack Development, and Software Engineering.
          I completed a 6-month research internship at DRDO (CEMILAC),
          where I built Hybrid Retrieval-Augmented Generation (RAG) systems
          using Large Language Models.
        </p>

        <p>
          My experience includes building AI-powered applications,
          fine-tuning LLMs, and developing scalable full-stack systems
          using React, Node.js, Python, and modern databases.
        </p>

        <p>
          I am passionate about building intelligent systems that solve
          real-world problems and actively seeking opportunities as an
          AI Engineer, Software Developer, or Full Stack Developer.
        </p>

      </motion.div>

    </section>
  );
}

export default About;
