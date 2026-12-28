
function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="logo">
        Sairam<span>.</span>
      </a>

      <p>
        Designed & Developed by Boyapati Sairam
      </p>

      <p>
        © {new Date().getFullYear()} Boyapati Sairam.
        All Rights Reserved.
      </p>

      <a href="#home" className="back-top">
        Back to Top ↑
      </a>
    </footer>
  );
}

export default Footer;
