import './Hero.css';

function Hero() {
  const handleClick = (e, targetId) => {
    e.preventDefault();
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero">
      <div className="hero__overlay"></div>
      <div className="hero__content">
        <p className="hero__tagline">RELIABLE &bull; PROFESSIONAL &bull; ON TIME</p>
        <h1 className="hero__title">
          Trailer Hauling<br />
          <span className="hero__title-accent">Done Right.</span>
        </h1>
        <p className="hero__subtitle">
          From heavy equipment to oversized loads, we deliver with precision
          and care across the country. Trusted by businesses and individuals since 2008.
        </p>
        <div className="hero__buttons">
          <a
            href="#contact"
            className="hero__btn hero__btn--primary"
            onClick={(e) => handleClick(e, 'contact')}
          >
            Request a Quote
          </a>
          <a
            href="#company"
            className="hero__btn hero__btn--secondary"
            onClick={(e) => handleClick(e, 'company')}
          >
            Learn More
          </a>
        </div>
        <div className="hero__stats">
          <div className="hero__stat">
            <span className="hero__stat-number">15+</span>
            <span className="hero__stat-label">Years Experience</span>
          </div>
          <div className="hero__stat-divider"></div>
          <div className="hero__stat">
            <span className="hero__stat-number">10K+</span>
            <span className="hero__stat-label">Loads Delivered</span>
          </div>
          <div className="hero__stat-divider"></div>
          <div className="hero__stat">
            <span className="hero__stat-number">48</span>
            <span className="hero__stat-label">States Served</span>
          </div>
        </div>
      </div>
      <div className="hero__scroll-indicator">
        <span></span>
      </div>
    </section>
  );
}

export default Hero;
