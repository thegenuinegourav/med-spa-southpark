import { useState, useEffect, useCallback } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const testimonials = [
  {
    text: 'The HydraLuxx facial was absolutely transformative. My skin hasn\'t looked this radiant in years. The team made me feel pampered from the moment I walked in.',
    name: 'Caroline M.',
    detail: 'HydraLuxx Facial Client',
  },
  {
    text: 'I was nervous about injectables, but the precision and care here put me completely at ease. The results are so natural — my friends just say I look refreshed.',
    name: 'Diane W.',
    detail: 'Cosmetic Injectable Client',
  },
  {
    text: 'After just two laser resurfacing sessions, the difference is remarkable. My confidence has soared. Med Spa SouthPark is truly in a class of its own.',
    name: 'Priya S.',
    detail: 'Laser Resurfacing Client',
  },
  {
    text: 'The atmosphere here is unlike any medical spa I\'ve visited. It feels like a serene sanctuary. Every detail, from the consultation to aftercare, was flawless.',
    name: 'Lauren K.',
    detail: 'Monthly Membership Client',
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [sectionRef, sectionVisible] = useScrollAnimation();

  const advance = useCallback(() => {
    setActive((prev) => (prev + 1) % testimonials.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(advance, 5000);
    return () => clearInterval(timer);
  }, [paused, advance]);

  return (
    <section className="testimonials section-padding" id="results">
      <div className="container">
        <div
          ref={sectionRef}
          className={`section-header scroll-reveal${sectionVisible ? ' visible' : ''}`}
        >
          <span className="label">Client Transformations</span>
          <h2 className="heading-lg">Stories of Radiance</h2>
          <div className="ornament">
            <div className="ornament-diamond" />
          </div>
        </div>

        <div
          className="testimonial-container"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="testimonial-quote-mark">&ldquo;</div>

          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`testimonial-slide${index === active ? ' active' : ''}`}
            >
              <p className="testimonial-text">{testimonial.text}</p>
              <div className="testimonial-author">
                <span className="testimonial-author-name">{testimonial.name}</span>
                <span className="testimonial-author-detail">{testimonial.detail}</span>
              </div>
            </div>
          ))}

          <div className="testimonial-dots">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`testimonial-dot${index === active ? ' active' : ''}`}
                onClick={() => setActive(index)}
                aria-label={`View testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
