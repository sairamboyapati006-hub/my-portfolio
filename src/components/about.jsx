
function About() {
  return (
    <section className="about section" id="about">
      <div className="section-heading">
        <p>GET TO KNOW ME</p>
        <h2>About <span>Me</span></h2>
      </div>

      <div className="about-content">
        <div className="about-card">
          <h3>Python Full Stack Developer</h3>

          <p>
            I am Boyapati Sairam, an aspiring Python Full Stack
            Developer from Hyderabad, Telangana. I enjoy building
            responsive web applications and developing backend
            solutions.
          </p>

          <p>
            I have hands-on knowledge of Python, FastAPI,
            HTML, CSS, JavaScript and SQL. I am passionate
            about learning new technologies, solving problems
            and improving my development skills.
          </p>

          <p>
            I completed my Bachelor of Computer Applications
            from Spaces Degree College, affiliated with
            Andhra University, in 2026.
          </p>

          <a href="#contact" className="primary-btn">
            Let's Connect
          </a>
        </div>

        <div className="about-info">
          <div className="info-box">
            <h3>2026</h3>
            <p>BCA Graduate</p>
          </div>

          <div className="info-box">
            <h3>Python</h3>
            <p>Backend Development</p>
          </div>

          <div className="info-box">
            <h3>FastAPI</h3>
            <p>REST API Development</p>
          </div>

          <div className="info-box">
            <h3>Web</h3>
            <p>Frontend Development</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
