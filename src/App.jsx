import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TreatmentGallery from './components/TreatmentGallery';
import Testimonials from './components/Testimonials';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TreatmentGallery />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
