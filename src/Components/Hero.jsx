import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import profile from "../assets/profile.avif";
import "../styles/Hero.css";

const roles = [
  "Full Stack Developer",
  "Web Developer",
  "React Developer",
  "MERN Stack Developer"
];

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2000); // change every 2 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero-section">
      <div className="container hero-container">

        {/* LEFT CONTENT */}
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h5 className="intro-text">Hi, I am</h5>

          <h1 className="hero-name">
            Akanksha <span>Baykar</span>
          </h1>

          <h3 className="hero-role">
            I am a{" "}
            <motion.span
              key={roles[roleIndex]}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              {roles[roleIndex]}
            </motion.span>
          </h3>

          <p className="hero-desc">
            I’m a passionate web developer specializing in the MERN stack.
            I love building modern, responsive, and scalable web applications
            with clean UI and powerful backend logic.
          </p>

          <a href="/resume.pdf" className=" hero-btn1">
            DOWNLOAD CV
          </a>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          className="hero-img-wrapper"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="hero-img-border">
            <img src={profile} alt="profile" />
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
