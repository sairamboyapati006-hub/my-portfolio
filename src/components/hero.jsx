
function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-tag">WELCOME TO MY PORTFOLIO</p>

        <h1>
          Hi, I'm <span>Boyapati Sairam</span>
        </h1>

        <h2>Python Full Stack Developer</h2>

        <p className="hero-description">
          I build responsive web applications and powerful backend
          solutions using Python, FastAPI, JavaScript and modern
          technologies. I enjoy solving problems and creating
          meaningful digital experiences.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            View My Work
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>
        </div>

        <div className="hero-socials">
          <a href="https://github.com/sairamboyapati006-hub"
             target="_blank" rel="noreferrer">
            GitHub ↗
          </a>

          <a href="https://www.linkedin.com/in/sairam-boyapati-15b77241b"
             target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
        </div>
      </div>

      <div className="hero-image">
        <div className="profile-circle">
          BS
        </div>
        <div className="floating-card">
          <span>💻</span> Python Developer
        </div>
      </div>
    </section>
  );
}

export default Hero;
