import './Company.css';

const services = [
  {
    icon: '🚛',
    title: 'Flatbed Hauling',
    description:
      '',
  },
  {
    icon: '📦',
    title: 'Enclosed Transport',
    description:
      '',
  },
  {
    icon: '⚙️',
    title: 'Equipment Moving',
    description:
      '',
  },
];

function Company() {
  return (
    <>
    <section id="company" className="company">
      <div className="company__container">
        <div className="company__header">
          <p className="company__label">ABOUT US</p>
          <h2 className="company__title">
            Built on Trust.<br />
            Driven by Excellence.
          </h2>
          <p className="company__description">
            Founded in 2008, HaulPro has grown from a single-truck operation into one of the
            most trusted trailer hauling companies in the nation. We combine decades of
            industry experience with modern logistics technology to ensure your cargo
            arrives safely, on time, every time.
          </p>
        </div>

        <div className="company__values">
          <div className="company__value">
            <div className="company__value-number">01</div>
            <h3>Safety First</h3>
            <p>
              Every load is inspected, secured, and verified by certified professionals
              before hitting the road. Zero compromises.
            </p>
          </div>
          <div className="company__value">
            <div className="company__value-number">02</div>
            <h3>Transparent Pricing</h3>
            <p>
              No hidden fees, no surprise charges. You get a detailed quote upfront
              and that's exactly what you pay.
            </p>
          </div>
          <div className="company__value">
            <div className="company__value-number">03</div>
            <h3>On-Time Delivery</h3>
            <p>
              With a 98.5% on-time delivery rate, we take schedules seriously.
              Your timeline is our commitment.
            </p>
          </div>
        </div>

      </div>
    </section>

    <section className="services">
      <div className="services__container">
        <h2 className="services__title">Our Services</h2>
        <div className="services__grid">
          {services.map((service, index) => (
            <div key={index} className="services__card">
              <span className="services__icon">{service.icon}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
    </>
  );
}

export default Company;
