
function Contact() {
  return (
    <section className="contact section" id="contact">
      <div className="section-heading">
        <p>GET IN TOUCH</p>
        <h2>Contact <span>Me</span></h2>
      </div>

      <div className="contact-content">
        <h3>Let's Work Together!</h3>

        <p>
          I am looking for opportunities to start my career
          as a Python Full Stack Developer. Feel free to
          contact me for opportunities or collaboration.
        </p>

        <a
          href="mailto:sairamboyapati006@gmail.com"
          className="primary-btn"
        >
          Send Me an Email
        </a>

        <div className="contact-links">
          <a href="https://github.com/sairamboyapati006-hub"
             target="_blank" rel="noreferrer">
            GitHub ↗
          </a>

          <a href="https://www.linkedin.com/in/sairam-boyapati-15b77241b"
             target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
        </div>

        <p className="email">
          sairamboyapati006@gmail.com
        </p>
      </div>
    </section>
  );
}

export default Contact;
