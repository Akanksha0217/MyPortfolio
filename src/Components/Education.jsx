import React from "react";
import "../styles/Education.css";

const educationData = [
  {
    degree: "B.E. in Computer Engineering",
    institute: "Government College of Engineering and Research",
    score: "CGPA: 8.95",
    location: "Pune,Maharashtra, India",
    description:
      "Focused on software development, data structures, DBMS, and full-stack web technologies.",
  },
  {
    degree: "HSC ",
    institute: "Vidhyadham Junior College",
    score: "87.85%",
    location: "Shirur,Pune,Maharashtra, India",
    description:
      "Completed Higher Secondary Education with strong academic performance.",
  },
  {
    degree: "SSC",
    institute: "Vidhyadham High School",
    score: "90.60%",
    location: "Shirur,Maharashtra, India",
    description:
      "Completed Secondary Education with distinction and strong foundation in academics.",
  },
];

const Education = () => {
  return (
    <section className="education-section" id="education">
      <h2 className="section-title">Education</h2>

      <div className="education-container">
        {educationData.map((edu, index) => (
          <div className="education-card" key={index}>
            <div className="edu-header">
              <div>
                <h3>{edu.institute}</h3>
                <span className="edu-year">{edu.year}</span>
                <p className="edu-location">{edu.location}</p>
              </div>
            </div>

            <h4 className="edu-degree">{edu.degree}</h4>
            <p className="edu-description">{edu.description}</p>
            <p className="edu-grade">{edu.score}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
