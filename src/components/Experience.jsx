// src/components/Experience.jsx
import React from "react";
import { FaBriefcase } from "react-icons/fa";

const experiences = [
  {
    role: "Web Developer Intern",
    company: "Unified Mentor",
    duration: "May 5, 2024 – June 6, 2024",
    details: [
      "Built and optimized responsive web pages using HTML, CSS, JavaScript, and React.js.",
      "Improved frontend design for better user experience and accessibility.",
      "Assisted in debugging and testing for cross-browser compatibility.",
      "Collaborated with mentors and peers, gaining real-world dev workflow exposure.",
    ],
  },
  {
    role: "Full Stack Python Development (Ongoing)",
    company: "VCodez",
    duration: "July 2024 – Present",
    details: [
      "Learning Python, Django/Flask, REST APIs, MySQL/PostgreSQL, and React.js.",
      "Working on CRUD apps, authentication systems, and API integrations.",
      "Strengthening full-stack foundations for scalable web applications.",
    ],
  },
];

const styles = {
  section: {
    padding: "80px 20px",
    background: "linear-gradient(to bottom, #f9f9f9, #f0f0f0)",
  },
  title: {
    textAlign: "center",
    fontSize: "2.5rem",
    fontWeight: "bold",
    marginBottom: "60px",
    color: "#222",
  },
  icon: {
    marginRight: "10px",
    color: "#007bff",
  },
  timeline: {
    position: "relative",
    maxWidth: "900px",
    margin: "0 auto",
    paddingLeft: "30px",
    borderLeft: "4px solid #007bff",
  },
  item: {
    position: "relative",
    marginBottom: "40px",
  },
  dot: {
    position: "absolute",
    left: "-12px",
    top: "8px",
    width: "20px",
    height: "20px",
    background: "#007bff",
    border: "4px solid #fff",
    borderRadius: "50%",
    boxShadow: "0 0 8px rgba(0, 123, 255, 0.5)",
  },
  content: {
    background: "#fff",
    padding: "20px 25px",
    borderRadius: "10px",
    boxShadow: "0 6px 15px rgba(0, 0, 0, 0.1)",
    transition: "transform 0.2s, boxShadow 0.2s",
  },
  role: {
    fontSize: "1.4rem",
    fontWeight: "600",
    color: "#222",
    margin: "0",
  },
  company: {
    fontSize: "1.1rem",
    fontWeight: "500",
    color: "#007bff",
    margin: "5px 0",
  },
  duration: {
    fontSize: "0.9rem",
    color: "#777",
    fontStyle: "italic",
  },
  list: {
    marginTop: "10px",
    paddingLeft: "20px",
    color: "#444",
    lineHeight: "1.6",
  },
  listItem: {
    marginBottom: "6px",
  },
};

const Experience = () => {
  return (
    <section id="experience" style={styles.section}>
      <h2 style={styles.title}>
        <FaBriefcase style={styles.icon} /> Experience
      </h2>

      <div style={styles.timeline}>
        {experiences.map((exp, index) => (
          <div style={styles.item} key={index}>
            <div style={styles.dot}></div>
            <div style={styles.content}>
              <h3 style={styles.role}>{exp.role}</h3>
              <h4 style={styles.company}>{exp.company}</h4>
              <p style={styles.duration}>{exp.duration}</p>
              <ul style={styles.list}>
                {exp.details.map((detail, i) => (
                  <li style={styles.listItem} key={i}>
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
