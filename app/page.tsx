import { About } from "@/components/About";
import { Clients } from "@/components/Clients";
import { Cta } from "@/components/Cta";
import { FAQ } from "@/components/FAQ";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Navbar } from "@/components/Navbar";
import { Pricing } from "@/components/Pricing";
import { ScrollToTop } from "@/components/ScrollToTop";
import { Services } from "@/components/Services";
import { Team } from "@/components/Team";
import { Testimonials } from "@/components/Testimonials";

export default function Home() {
  return (
    <div className="items-center justify-items-center min-h-screen px-8 pb-20 gap-16 sm:px-20 font-[family-name:var(--font-geist-sans)]">
      <Navbar />
      <Hero />
      <Clients />
      <About />
      <HowItWorks />
      {/* <Features /> */}
      <Services />
      <Cta />
      <Testimonials />
      <Team />
      <Pricing />
      {/* <Newsletter />  */}
      <FAQ />
      <Footer />
      <ScrollToTop />
    </div>
  );
}
