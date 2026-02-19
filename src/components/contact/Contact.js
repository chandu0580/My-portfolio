import React from "react";
import "./Contact.css";
import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin, FaPhone } from "react-icons/fa";

function Contact() {

  const contactInfo = [
    {
      icon: <FaEnvelope />,
      text: "yadav.chandu.545655@gmail.com",
      link: "mailto:yadav.chandu.545655@gmail.com"
    },
    {
      icon: <FaPhone />,
      text: "+91 84314 46252",
      link: "tel:+918431446252"
    },
    {
      icon: <FaGithub />,
      text: "github.com/chandu0580",
      link: "https://github.com/chandu0580"
    },
    {
      icon: <FaLinkedin />,
      text: "linkedin.com/in/chanduyadav023",
      link: "https://linkedin.com/in/chanduyadav023"
    }
  ];

  return (
    <section id="contact" className="contact">

      <div className="contact-container">

        <motion.h2
          className="section-title"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          Contact Me
        </motion.h2>

        <div className="contact-grid">

          {contactInfo.map((item, index) => (

            <motion.a
              href={item.link}
              key={index}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >

              <div className="icon">{item.icon}</div>

              <p>{item.text}</p>

            </motion.a>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Contact;
