import '../css/header.css'
import logo from "../assets/images/logo.png";

function Header() {
  return (
    <header className="header-area header-sticky">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <nav className="main-nav">
              <a href="index.html" className="logo">
                <img src={logo} alt="Logo" />
              </a>

              <ul className="nav">
                <li className="scroll-to-section">
                  <a href="#top" className="active">Home</a>
                </li>

                <li className="scroll-to-section">
                  <a href="#courses">Courses</a>
                </li>

                <li className="scroll-to-section">
                  <a href="#about">About Us</a>
                </li>

                <li className="scroll-to-section">
                  <a href="#testimonials">Testimonials</a>
                </li>

                <li className="scroll-to-section">
                  <a href="#contact-us">Contact Us</a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;