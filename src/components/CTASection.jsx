import { Calendar, Gift, MapPin } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function CTASection() {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section className="cta-section section-padding" id="book">
      <div
        ref={ref}
        className={`cta-content scroll-reveal${isVisible ? ' visible' : ''}`}
      >
        <span className="label">Begin Your Transformation</span>
        <h2 className="heading-lg">Your Radiance Awaits</h2>
        <div className="ornament">
          <div className="ornament-diamond" />
        </div>
        <p className="body-lg">
          Schedule a complimentary consultation with our specialists and discover 
          a personalized treatment plan crafted exclusively for you.
        </p>

        <div className="cta-buttons">
          <a href="#book" className="btn btn-gold">
            <Calendar size={16} />
            Book Your Consultation
          </a>
          <a href="#specials" className="btn btn-white-outline">
            <Gift size={16} />
            View Monthly Specials
          </a>
        </div>

        <div className="cta-location">
          <p>
            <MapPin size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} />
            4400 Sharon Rd N10A, Charlotte, NC 28211 — SouthPark Mall
          </p>
        </div>
      </div>
    </section>
  );
}
