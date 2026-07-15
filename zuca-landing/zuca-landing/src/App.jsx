import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BookingMethods from "./components/BookingMethods";
import WhyChoose from "./components/WhyChoose";
import HowItWorks from "./components/HowItWorks";
import Testimonials from "./components/Testimonials";
import FooterCTA from "./components/FooterCTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Navbar />
      <Hero />
      <BookingMethods />
      <WhyChoose />
      <HowItWorks />
      <Testimonials />
      <FooterCTA />
      <Footer />
    </div>
  );
}
