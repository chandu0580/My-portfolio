import React from "react";
import "./Hero.css";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import profile from "../../assets/images/profile.png";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

function Hero() {

  const particlesInit = async (main) => {
    await loadFull(main);
  };

  return (
    <section id="home" className="hero">

      {/* PARTICLES BACKGROUND */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          background: {
            color: "#020617"
          },
          fpsLimit: 60,
          particles: {
            number: {
              value: 60
            },
            color: {
              value: "#00f5ff"
            },
            links: {
              enable: true,
              color: "#00f5ff",
              distance: 150,
              opacity: 0.3
            },
            move: {
              enable: true,
              speed: 1
            },
            opacity: {
              value: 0.4
            },
            size: {
              value: 2
            }
          }
        }}
      />

      <div className="hero-container">

        {/* LEFT SIDE */}
        <motion.div
          className="hero-left"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >

          <h1 className="hero-title">
            Hi, I'm <span className="highlight">Chandu Yadav S</span>
          </h1>

          <h2 className="typing-text">

            <TypeAnimation
              sequence={[
                "Generative AI Engineer", 2000,
                "DRDO Research Intern", 2000,
                "LLM & RAG Developer", 2000,
                "Full Stack Developer", 2000,
                "MCA AI Specialist", 2000
              ]}
              speed={50}
              repeat={Infinity}
            />

          </h2>

          {/* UPDATED SUMMARY WITH MCA */}
          <p className="hero-description">

            MCA student at CMR University, Bengaluru, specializing in Generative AI,
            Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), and
            intelligent AI systems. Research Intern at DRDO (CEMILAC), where I developed
            advanced AI-powered aerospace document retrieval solutions using modern NLP
            and embedding techniques. Experienced in building scalable AI platforms,
            full stack applications, and real-world intelligent systems. Passionate about
            advancing next-generation AI technologies and creating impactful software solutions.

          </p>

          <div className="hero-buttons">

            <a href="/resume.pdf" download className="btn primary-btn">
              Download Resume
            </a>

            <a href="#projects" className="btn secondary-btn">
              View Projects
            </a>

          </div>

        </motion.div>


        {/* RIGHT SIDE IMAGE */}
        <motion.div
          className="hero-right"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >

          <div className="image-wrapper">

            <img
              src={profile}
              alt="Chandu Yadav S"
              className="profile-img"
            />

            <div className="glow"></div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default Hero;
