import './Contact.css';

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact__container">
        <div className="contact__header">
          <p className="contact__label">GET IN TOUCH</p>
          <h2 className="contact__title">
            Ready to Move<br />Your Cargo?
          </h2>
          <p className="contact__subtitle">
            Get a free, no-obligation quote today. Our team responds within 2 hours.
          </p>
        </div>

        <div className="contact__content">
          <div className="contact__info">
            <div className="contact__info-card">
              <div className="contact__info-icon">📞</div>
              <h3>Call Us</h3>
              <p>(555) 234-5678</p>
              <span>Mon–Sat, 6AM–8PM</span>
            </div>
            <div className="contact__info-card">
              <div className="contact__info-icon">✉️</div>
              <h3>Email Us</h3>
              <p>quotes@haulpro.com</p>
              <span>We reply within 2 hours</span>
            </div>
            <div className="contact__info-card">
              <div className="contact__info-icon">📍</div>
              <h3>Visit Us</h3>
              <p>4820 Industrial Blvd</p>
              <span>Dallas, TX 75247</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
