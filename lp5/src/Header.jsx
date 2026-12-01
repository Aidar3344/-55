
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <a href="#" className="logo">
          <span className="logo-icon"></span>
          Tweakful
        </a>

        <nav className="header-nav">
          <a href="#">Home</a>
          <a href="#">Features</a>
          <a href="#">Pricing</a>
          <a href="#">About Us</a>
          <a href="#">Help</a>
        </nav>

        <a href="#" className="header-button">
          Start Listening →
        </a>
      </div>
    </header>
  );
}

export default Header;
