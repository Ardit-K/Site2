import './Testimonials.css';

const testimonials = [
  {
    name: 'Marcus Johnson',
    role: 'Operations Manager, BuildRight Construction',
    text: "HaulPro has been our go-to for heavy equipment hauling for over 5 years. Their attention to detail and on-time performance is unmatched. We've never had a single issue with damaged cargo.",
    rating: 5,
  },
  {
    name: 'Sarah Mitchell',
    role: 'Farm Owner, Mitchell Family Farms',
    text: "Moving our farm equipment across state lines used to be a nightmare until we found HaulPro. Professional drivers, fair pricing, and they treat your equipment like it's their own.",
    rating: 5,
  },
  {
    name: 'David Chen',
    role: 'Logistics Director, Pacific Manufacturing',
    text: "The real-time tracking and communication from HaulPro's team is outstanding. We always know exactly where our shipments are. They've become an essential part of our supply chain.",
    rating: 5,
  },
  {
    name: 'Lisa Rodriguez',
    role: 'Owner, Rodriguez Auto Dealership',
    text: "We ship luxury vehicles with HaulPro's enclosed transport service. The care they take with every vehicle gives us total peace of mind. Highly recommended for anyone with high-value cargo.",
    rating: 5,
  },
  {
    name: 'James Wright',
    role: 'Project Manager, Apex Energy',
    text: "When we needed oversized industrial equipment moved on a tight deadline, HaulPro delivered — literally. Their team worked around the clock to make sure we stayed on schedule.",
    rating: 5,
  },
  {
    name: 'Karen Thompson',
    role: 'Homeowner',
    text: "I was relocating and needed my boat and trailer hauled 800 miles. HaulPro made it effortless. The quote was fair, the driver was punctual, and everything arrived in perfect condition.",
    rating: 5,
  },
];

function Testimonials() {
  return (
    <section id="testimonials" className="testimonials">
      <div className="testimonials__container">
        <div className="testimonials__header">
          <p className="testimonials__label">TESTIMONIALS</p>
          <h2 className="testimonials__title">
            What Our Clients Say
          </h2>
          <p className="testimonials__subtitle">
            Don't just take our word for it. Here's what the people we work with have to say.
          </p>
        </div>

        <div className="testimonials__grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-card__stars">
                {Array.from({ length: testimonial.rating }, (_, i) => (
                  <span key={i} className="testimonial-card__star">★</span>
                ))}
              </div>
              <p className="testimonial-card__text">"{testimonial.text}"</p>
              <div className="testimonial-card__author">
                <div className="testimonial-card__avatar">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="testimonial-card__name">{testimonial.name}</p>
                  <p className="testimonial-card__role">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
