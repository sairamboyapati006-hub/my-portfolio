
function Header() {
  return (
    <header className="header">
      <a href="#home" className="logo">
        Sairam<span>.</span>
      </a>

      <nav className="navbar">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>

      <a href="#contact" className="hire-btn">
        Hire Me
      </a>
    </header>
  );
}

export default Header;
