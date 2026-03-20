import { Sparkles, UserCheck, Zap, ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const treatments = [
  {
    icon: Zap,
    title: 'Advanced Laser Resurfacing',
    description:
      'State-of-the-art fractional laser technology that stimulates collagen renewal, smooths texture, and reveals luminous, youthful skin from within.',
    link: 'Discover Laser Treatments',
  },
  {
    icon: Sparkles,
    title: 'HydraLuxx Medical Facials',
    description:
      'Our signature medical-grade facial combines deep cleansing, exfoliation, and infusion of medical-grade serums for an instant, visible glow.',
    link: 'Explore Facials',
  },
  {
    icon: UserCheck,
    title: 'Precision Cosmetic Injectables',
    description:
      'Expert-administered Botox and dermal fillers for natural-looking results. Subtle enhancements that let your authentic beauty shine through.',
    link: 'Learn About Injectables',
  },
];

export default function TreatmentGallery() {
  const [headerRef, headerVisible] = useScrollAnimation();
  const [gridRef, gridVisible] = useScrollAnimation(0.1);

  return (
    <section className="treatments section-padding" id="treatments">
      <div className="container">
        <div
          ref={headerRef}
          className={`section-header scroll-reveal${headerVisible ? ' visible' : ''}`}
        >
          <span className="label">Signature Treatments</span>
          <h2 className="heading-lg">The Art of Rejuvenation</h2>
          <div className="ornament">
            <div className="ornament-diamond" />
          </div>
          <p className="body-lg">
            Each treatment is meticulously tailored by our board-certified specialists, 
            blending cutting-edge technology with an artist&apos;s touch.
          </p>
        </div>

        <div ref={gridRef} className="treatment-grid">
          {treatments.map((treatment, index) => {
            const Icon = treatment.icon;
            return (
              <div
                key={treatment.title}
                className={`treatment-card scroll-reveal delay-${index + 1}${
                  gridVisible ? ' visible' : ''
                }`}
              >
                <div className="treatment-icon">
                  <Icon size={26} strokeWidth={1.5} />
                </div>
                <h3 className="heading-sm">{treatment.title}</h3>
                <p className="body-md">{treatment.description}</p>
                <a href="#book" className="treatment-link">
                  {treatment.link} <ArrowRight size={14} />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
