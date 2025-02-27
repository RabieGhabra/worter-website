import AboutUs from "./aboutus/page";
import Footer from "./components/Footer";
import Contact from "./contact/page";
import FAQSection from "./faq/page";
import HeroSection from "./home/page";
import Pricing from "./pricing/page";
import Solutions from "./solutions/page";
import Testimonals from "./testimonals/page";
import TestimonialsSlider from "./testimonals/page";


export default function Home() {
  return (
    <main>
     <HeroSection/>
     <AboutUs/>
     <Solutions/>
     <Testimonals/>
     <Pricing/>
     <FAQSection/>
     <Contact/>
     <Footer/>
    </main>
  )
}
