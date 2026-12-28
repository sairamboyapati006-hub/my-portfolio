
function Projects() {
  const projects = [
    {
      number: "01",
      title: "HireHub - Job Portal",
      description:
        "A job portal web application where employers can post job openings and users can browse jobs and submit applications. Includes registration and login functionality.",
      technologies: ["Python", "FastAPI", "HTML", "CSS", "JavaScript", "MySQL"],
      github: "https://github.com/sairamboyapati006-hub"
    },
    {
      number: "02",
      title: "Calculator Web Application",
      description:
        "A simple and user-friendly calculator application designed to perform basic arithmetic operations with a clean interface.",
      technologies: ["Python", "HTML", "CSS"],
      github: "https://github.com/sairamboyapati006-hub"
    },
    {
      number: "03",
      title: "Personal Portfolio",
      description:
        "A responsive personal portfolio website built to showcase my profile, technical skills, development projects and contact information.",
      technologies: ["React", "JavaScript", "CSS", "Vite"],
      github: "https://github.com/sairamboyapati006-hub"
    }
  ];

  return (
    <section className="projects section" id="projects">
      <div className="section-heading">
        <p>MY RECENT WORK</p>
        <h2>Featured <span>Projects</span></h2>
      </div>

      <div className="projects-container">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <span className="project-number">{project.number}</span>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="project-tech">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
            >
              View on GitHub ↗
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
