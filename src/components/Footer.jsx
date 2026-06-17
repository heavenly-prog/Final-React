import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="content-wrapper">
        <div className="footer-content">
          <div className="footer-section">
            <h3>About Blinker</h3>
            <p>Australia's most awarded car subscription platform.</p>
          </div>

          <div className="footer-section">
            <h3>Follow Us</h3>

            <div className="social-links">
              <a href="#"><FaFacebook /></a>
              <a href="#"><FaTwitter /></a>
              <a href="#"><FaInstagram /></a>
              <a href="#"><FaLinkedin /></a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;