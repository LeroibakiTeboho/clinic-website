"use client";
import { useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Hero from "@/components/HeroComponent";
import Services from "@/components/ServiceComponent";
import Testimonials from "@/components/TestimonialComponent";
import Process from "@/components/ProcessComponent";
import About from "@/components/AboutComponent";
import Footer from "@/components/FooterComponent";
import Navbar from "@/components/NavbarComponent";
import Contact from "@/components/ContactComponent";



const LuxuryMedicalClinic = () => {
  const mainRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: mainRef,
    offset: ["start start", "end end"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.1], [0, 1]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [0.95, 1]);

  return (
    <div
      ref={mainRef}
      className="min-h-screen bg-[#f9f9f9] font-sans overflow-x-hidden"
    >
      <Navbar />
      <Hero />
      <Services />
      <Testimonials />
      <Process />
      <About />
      <Contact />
      <Footer />
    </div>
  );
};

export default LuxuryMedicalClinic;
