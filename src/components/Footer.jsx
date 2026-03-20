import { Instagram, Facebook, Phone } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <span className="nav-logo-main">Med Spa</span>
            <span className="nav-logo-sub">SouthPark</span>
            <p className="body-md">
              Charlotte&apos;s premier destination for advanced aesthetic medicine 
              and luxury skincare, nestled in the heart of SouthPark.
            </p>
          </div>

          <div>
            <h4 className="footer-heading">Treatments</h4>
            <div className="footer-links">
              <a href="#treatments">Laser Resurfacing</a>
              <a href="#treatments">HydraLuxx Facials</a>
              <a href="#treatments">Cosmetic Injectables</a>
              <a href="#treatments">Skin Tightening</a>
              <a href="#treatments">Chemical Peels</a>
            </div>
          </div>

          <div>
            <h4 className="footer-heading">Visit Us</h4>
            <div className="footer-links">
              <p>4400 Sharon Rd N10A</p>
              <p>Charlotte, NC 28211</p>
              <p>SouthPark Mall</p>
              <a href="tel:+17045551234">(704) 555-1234</a>
              <a href="mailto:hello@medspa-southpark.com">hello@medspa-southpark.com</a>
            </div>
          </div>

          <div>
            <h4 className="footer-heading">Hours</h4>
            <div className="footer-links">
              <p>Mon — Fri: 9am – 7pm</p>
              <p>Saturday: 9am – 5pm</p>
              <p>Sunday: Closed</p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {year} Med Spa SouthPark. All rights reserved.</p>
          <div className="footer-social">
            <a href="#" aria-label="Instagram">
              <Instagram size={16} />
            </a>
            <a href="#" aria-label="Facebook">
              <Facebook size={16} />
            </a>
            <a href="#" aria-label="Phone">
              <Phone size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
