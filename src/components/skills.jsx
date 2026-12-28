
function Skills() {
  const skills = [
    { name: "Python", category: "Programming" },
    { name: "FastAPI", category: "Backend" },
    { name: "HTML5", category: "Frontend" },
    { name: "CSS3", category: "Frontend" },
    { name: "JavaScript", category: "Programming" },
    { name: "React", category: "Frontend" },
    { name: "MySQL", category: "Database" },
    { name: "SQL", category: "Database" },
    { name: "Git", category: "Tools" },
    { name: "GitHub", category: "Tools" },
    { name: "REST APIs", category: "Backend" },
    { name: "OOP", category: "Core Concepts" }
  ];

  return (
    <section className="skills section" id="skills">
      <div className="section-heading">
        <p>WHAT I WORK WITH</p>
        <h2>Technical <span>Skills</span></h2>
      </div>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <h3>{skill.name}</h3>
            <p>{skill.category}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
