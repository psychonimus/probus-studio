import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SculptureHero from "../../liquid-sculpture-hero/liquid-sculpture-hero";
import About from "./About/Showreel";
import AboutFounder from "./AboutFounder/AboutFounder";
import HowWeWorkSection from "./HowWeWork/HowWeWork";
import OurServices from "./OurServices/OurServices";
import TrustedBy from "./TrustedBy/TrustedBy";
// import Footer from "./Footer/Footer";
import CleanTestimonial from "./CleanTestimonials/CleanTestimonial";
import BlogsList from "./BlogsList.jsx/BlogsList";
import GlassReveal21st from "../../LiquidGlassLogoReveal/LiquidGlassLogoReveal";
import OurPointOfView from "./OurPointOfView/OurPointOfView";
import ScrollReveal from "./ScrollReveal/ScrollReveal";
import scrollRevealData from '../Home/ScrollReveal/scrollRevealData'

// Plays only on initial website load to the Home page (persists across client-side navigation)
let hasPlayedHomeIntro = false;

const Home = () => {
  const [showLoader, setShowLoader] = useState(() => !hasPlayedHomeIntro);

  useEffect(() => {
    if (!showLoader) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [showLoader]);

  const handleLoaderComplete = () => {
    hasPlayedHomeIntro = true;
    setShowLoader(false);
  };

  return (
    <>
      <AnimatePresence>
        {showLoader && (
          <motion.div
            key="home-glass-loader"
            initial={{ opacity: 1 }}
            exit={{
              opacity: 0,
              transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 },
            }}
            className="fixed inset-0 z-[2000] bg-[#F9F8F7] overflow-hidden"
          >
            <motion.div
              initial={{ scale: 1, opacity: 1 }}
              exit={{
                scale: 2.4,
                opacity: 0,
                transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
              }}
              className="w-full h-full origin-center"
            >
              <GlassReveal21st
                logo="/images/probusstudio-logo.svg"
                background="#F9F8F7"
                logoColor="#111111"
                look="light"
                tileSize={350}
                logoScale={0.7}
                finalScale={0.8}
                loop={false}
                speed={1}
                hold={0.6}
                onComplete={handleLoaderComplete}
                className="custom-logo-reveal"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      
      <SculptureHero />

      <OurPointOfView />


      {/* <Hero /> */}
      <About />

      <OurServices />
      <AboutFounder />
      <TrustedBy />
      <ScrollReveal
        items={scrollRevealData}
        smoothScroll={true}
        spacer="30vh"
        imageHeight="400px"
      />

      <main className="testimonial-page">
        <CleanTestimonial />
      </main>
      <HowWeWorkSection />
      <BlogsList />
    </>
  );
};

export default Home;
