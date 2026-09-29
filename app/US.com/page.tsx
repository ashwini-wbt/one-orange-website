import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import BrandLogos from "@/components/sections/BrandLogos";
import Testimonials from "@/components/sections/Testimonials";
import Services from "@/components/sections/Services"; 
import Metrics from "@/components/sections/Metrics";     
import TrustedBy from "@/components/sections/TrustedBy";

export default function HomeUS() {
  return (
    <main className="min-h-screen flex flex-col w-full overflow-x-hidden bg-white">
      <Header />
      
      <div className="mt-20">
        <Hero country="US" />
        <BrandLogos />
        <Testimonials />
        <Services />
        <Metrics />
        <TrustedBy />
      </div>
      
      <Footer />
    </main>
  );
}
