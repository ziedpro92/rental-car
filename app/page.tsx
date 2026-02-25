import Banner from "@/components/Banner/Banner";
import ContactUs from "@/components/Contact us/ContactUs";
import Footer from "@/components/Footer/Footer";
import HowItWorks from "@/components/HowItWorks/HowItWorks";
import Navbar from "@/components/Navbar/Navbar";
import PremiumFeatures from "@/components/PremiumFeatures/PremiumFeatures";
import Testimonials from "@/components/Testimonials/Testimonials";
import TopCars from "@/components/TopCars/TopCars";
import TrustedPartners from "@/components/TrustedPartners/TrustedPartners";

export default function Home() {
  return (
   <div >
    <Navbar />
    <Banner />
    <HowItWorks />
    <TopCars />
    <TrustedPartners />
    <PremiumFeatures />
    <Testimonials />
    <ContactUs />
    <Footer />
   </div>
  );
}
