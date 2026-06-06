import "../css/footer.css";
import logo from "../assets/images/logo.png";

function Footer() {
  return (
    <footer className="footer">

      <div className="container">

        <div className="footer-grid">

          {/* LOGO */}
          <div className="footer-brand">
            <img src={logo} alt="Robocrafters Logo" />
          </div>

          {/* LINKS */}
          <div className="footer-links">
            <h5>Quick Links</h5>
            <ul>
              <li><a href="#top">Home</a></li>
              <li><a href="#courses">Courses</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#testimonials">Testimonials</a></li>
              <li><a href="#contact-us">Contact</a></li>
            </ul>
          </div>

          {/* CONTACT */}
          <div className="footer-contact">
            <h5>Contact Info</h5>
            <p>📍 Hadat, Lebanon</p>
            <p>📞 70587868</p>
            <p>✉️ robocrafterslb@gmail.com</p>
          </div>

        </div>

        <hr />

        {/* BOTTOM */}
        <div className="footer-bottom">
          <p>
            © 2026 Robocrafters Academy Co. Ltd. All Rights Reserved.
            <br />
            Design: Eng. Mahdi Taha
          </p>
        </div>

      </div>

    </footer>
  );
}

export default Footer;