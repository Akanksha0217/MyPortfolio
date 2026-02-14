import { motion } from "framer-motion";
import "../styles/Skills.css";

const SkillBar = ({ name, level, color }) => (
  <div className="skill">
    <div className="skill-header">
      <span>{name}</span>
      <span>{level}%</span>
    </div>

    <div className="skill-bar">
      <motion.div
        className="skill-progress"
        style={{ background: color }}
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        transition={{ duration: 1 }}
      />
    </div>
  </div>
);

const Skills = () => {
  return (
    <section className="skills-section" id="skills">
      <h2 className="section-title">My Skills</h2>

      <div className="skills-grid">

        <div className="skills-card">
          <h3>Frontend</h3>
          <SkillBar name="React" level={90} color="#a855f7" />
          <SkillBar name="JavaScript" level={92} color="#a855f7" />
          <SkillBar name="HTML5" level={95} color="#a855f7" />
          <SkillBar name="CSS3" level={90} color="#a855f7" />
          <SkillBar name="Bootstrap" level={85} color="#a855f7" />
        </div>

        <div className="skills-card">
          <h3>Backend</h3>
          <SkillBar name="Node.js" level={85} color="#22c55e" />
          <SkillBar name="Express.js" level={80} color="#22c55e" />
          <SkillBar name="Python (Basic)" level={65} color="#22c55e" />
        </div>

        <div className="skills-card">
          <h3>Databases</h3>
          <SkillBar name="MongoDB" level={88} color="#3b82f6" />
          <SkillBar name="MySQL" level={75} color="#3b82f6" />
        </div>

        <div className="skills-card">
          <h3>Tools</h3>
          <SkillBar name="Git & GitHub" level={85} color="#f97316" />
          <SkillBar name="Postman" level={80} color="#f97316" />
          <SkillBar name="VS Code" level={70} color="#f97316" />
        </div>

        <div className="skills-card">
          <h3>Deployment</h3>
          <SkillBar name="Netlify" level={85} color="#ec4899" />
          <SkillBar name="Vercel" level={80} color="#ec4899" />
          <SkillBar name="Render" level={75} color="#ec4899" />
        </div>

        <div className="skills-card learning">
          <h3>Learning 🚀</h3>
          <SkillBar name="AI / ML" level={30} color="#facc15" />
          <SkillBar name="Power BI" level={40} color="#facc15" />
        </div>

      </div>
    </section>
  );
};

export default Skills;
