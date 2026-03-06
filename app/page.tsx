import Banner from "@/components/Banner/Banner";
import AboutUs from "@/components/AboutUs/AboutUs";
import ContactUs from "@/components/Contact us/ContactUs";
import Footer from "@/components/Footer/Footer";
import HowItWorks from "@/components/HowItWorks/HowItWorks";
import Navbar from "@/components/Navbar/Navbar";
import PremiumBrands from "@/components/PremiumBrands/PremiumBrands";
import PremiumFeatures from "@/components/PremiumFeatures/PremiumFeatures";
import Testimonials from "@/components/Testimonials/Testimonials";
import TopCars from "@/components/TopCars/TopCars";
import TrustedPartners from "@/components/TrustedPartners/TrustedPartners";

export default function Home() {
  return (
    <div>
      <Navbar />

      {/* 1. Hero — dark blue gradient overlay, pickup form sticks out */}
      <Banner />

      {/* 2. About Us — white bg, car + content side by side, BackgroundDecoration */}
      <AboutUs />

      {/* 3. How Car Rental Works — dark gradient, alternating steps */}
      <HowItWorks />

      {/* 4. Premium Brands — white bg, carousel ticker */}
      <PremiumBrands />

      {/* 5. Most Taken Cars — white bg */}
      <TopCars />

      {/* 6. Trusted Partners — dark bg with photo overlay (original) */}
      <TrustedPartners />

      {/* 7. Premium Features — white bg */}
      <PremiumFeatures />

      {/* 8. Testimonials — dark bg with photo overlay */}
      <Testimonials />

      {/* 9. Contact — white bg */}
      <ContactUs />

      <Footer />
    </div>
  );
}
