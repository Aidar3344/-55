
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-top">
          <div className="footer-about">
            <h2>Tweakful</h2>

            <h4>About Tweakful</h4>

            <p>
              Tweakful is HubSpot Theme Based On Engagement
              Design Framework, designed & developed by
              Openthrive.
            </p>

            <a href="#" className="footer-button">
              Button Text →
            </a>
          </div>

          <div className="footer-links">
            <div>
              <a href="#">Contact</a>
              <a href="#">Career</a>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms Of Services</a>
              <a href="#">GDPR</a>
              <a href="#">FAQs</a>
            </div>

            <div>
              <a href="#">Blog</a>
              <a href="#">Capabilities</a>
              <a href="#">Resources</a>
              <a href="#">Partnership</a>
              <a href="#">Integration</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            B2B website and engagement design solution that transform
            <br />
            marketing and sales performance like never before.
          </p>

          <span>
            © 2015-2020 Openthrive. All right reserved.
          </span>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
