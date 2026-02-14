import { motion } from "framer-motion";
import "../styles/About.css";

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="container about-container">

        {/* LEFT */}
        <motion.div
          className="about-text"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">About Me</h2>

          <p>
            Hello! I’m <span>Akanksha Baykar</span>, a passionate
            <strong> Full Stack MERN Developer</strong> who loves building
            modern, responsive, and scalable web applications.
          </p>
            <p className="about-intro">
            I have hands-on experience with frontend and backend technologies
            and love turning ideas into functional, scalable products.
          </p>

          <p>Outside of coding, I love to stay creative and inspired by:</p>

        <ul className="about-hobbies">
          <li>👉 Learning New Technologies 💻</li>
          <li>👉 Building Personal Projects 🚀</li>
          <li>👉 Exploring UI/UX Design 🎨</li>
        </ul>

          <p>
            I’m always eager to learn new technologies, improve my skills,
            and work on real-world projects that create impact.
          </p>
          <p className="quote">
          "Strive to build things that make a difference!"
        </p>

         
        </motion.div>

        {/* RIGHT */}
       {/* RIGHT */}
        <div className="about-right-wrapper">

          {/* WHAT I DO – STATIC */}
          <motion.div
            className="about-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3>What I Do</h3>
            <ul>
              <li>⚡ Build Full-Stack MERN Applications</li>
              <li>⚡ Create Responsive UI with React</li>
              <li>⚡ Develop REST APIs with Node & Express</li>
              <li>⚡ Work with MongoDB & Databases</li>
              <li>⚡ Optimize Performance & UX</li>
            </ul>
          </motion.div>

          {/* FLOATING CARD – FOCUS & GOAL */}
          <motion.div
            className="floating-card"
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <h3>🎯 Focus</h3>
            <p>Clean UI, Performance & Scalability</p>

            <h3>🚀 Goal</h3>
            <p>Become a skilled Full-Stack Engineer</p>
          </motion.div>

        </div>


        


      </div>
    </section>
  );
};

export default About;
