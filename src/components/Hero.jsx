import { Calendar, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="label hero-label">Charlotte&apos;s Premier Aesthetic Destination</p>

        <div className="ornament hero-ornament">
          <div className="ornament-diamond" />
        </div>

        <h1 className="heading-xl hero-title">
          Reveal Your Most<br /><em>Radiant</em> Self
        </h1>

        <p className="hero-subtitle">
          Experience the Million Dollar Glow
        </p>

        <p className="body-lg hero-description">
          Where advanced medical science meets artistry. Non-surgical rejuvenation, 
          precision injectables, and luxury skincare — tailored exclusively for you.
        </p>

        <div className="hero-ctas">
          <a href="#book" className="btn btn-gold">
            <Calendar size={16} />
            Book Your Consultation
          </a>
          <a href="#specials" className="btn btn-outline">
            <Sparkles size={16} />
            View Monthly Specials
          </a>
        </div>
      </div>

      <div className="hero-scroll-hint">
        <span>Explore</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}
