import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__logo">
              <span className="footer__logo-icon">◆</span>
              <span className="footer__logo-text">HAULPRO</span>
            </div>
            <p className="footer__tagline">
              Professional trailer hauling services you can trust.
              Moving America's cargo since 2008.
            </p>
          </div>

          
        </div>

        <div className="footer__bottom">
          <p>&copy; {new Date().getFullYear()} HaulPro Trailer Services. All rights reserved.</p>
          <div className="footer__bottom-links">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>DOT Compliance</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
