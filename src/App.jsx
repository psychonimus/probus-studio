import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Lenis from "lenis";

import ImmersiveFullscreenNav from "./components/ui/immersive-full-screen-nav";
import Home from "./components/pages/Home/Home";
import Footer from "./components/pages/Home/Footer/Footer";

const About = lazy(() => import("./components/pages/About/About"));
const BrandingIdentity = lazy(
  () => import("./components/pages/Services/BrandingIdentity/BrandingIdentity"),
);
const WebDevelopment = lazy(
  () => import("./components/pages/Services/WebDevelopment/WebDevelopment"),
);
const Contact = lazy(() => import("./components/pages/Contact/Contact"));
const CaseStudyOne = lazy(
  () => import("./components/pages/CaseStudies/CaseStudyOne/CaseStudyOne"),
);

const logo = "/images/probusstudio-logo.svg";

function AnimatedRoutes() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <Suspense fallback={<div className="min-h-screen bg-white" />}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/expertise/brand-creative" element={<BrandingIdentity />} />
            {/* <Route path="/expertise/branding" element={<BrandingIdentity />} /> */}
            
            <Route
              path="/expertise/digital-experience"
              element={<WebDevelopment />}
            />
            <Route path="/contact" element={<Contact />} />
            <Route path="/case-study" element={<CaseStudyOne />} />
            {/* <Route path="*" element={<Home />} /> */}
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    let rafId;

    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <BrowserRouter>
      <div className="bg-white">
        <ImmersiveFullscreenNav
          navConfig={{
            brand: logo,
            brandHref: "/",
            overlayBg: "#ffffff",
            headerOpenColor: "#111111",
            clipOrigin: "bottom",
          }}
          navContent={{
            agencyName: "Probus Studio",
            tagline: "Discover The Power Of Creative Transformation.",
            location: "Worldwide",

            links: [
              // { label: "Expertise", href: "/expertise" },

              {
                label: "Expertise",
                href: "/expertise",
                children: [
                  {
                    label: "Brand & Creative",
                    href: "/expertise/brand-creative",
                  },
                  {
                    label: "Communications & Influence",
                    href: "/expertise/communications-influence",
                  },
                  {
                    label: "Digital & Experience",
                    href: "/expertise/digital-experience",
                  },
                  {
                    label: "Experiential & Activation",
                    href: "/expertise/experiential-activation",
                  },
                  {
                    label: "Ecosystem & Engagement",
                    href: "/expertise/ecosystem-engagement",
                  },
                  {
                    label: "Media & Growth",
                    href: "/expertise/media-growth",
                  },
                  {
                    label: "Leadership Influence",
                    href: "/expertise/leadership-influence",
                  },
                  {
                    label: "Business Solutions",
                    href: "/expertise/business-solutions",
                  },
                ],
              },
              { label: "About", href: "/about" },
              {
                label: "Industries",
                href: "/industries",
                children: [
                  {
                    label: "Engineering & Industrial",
                    href: "/industries/engineering-industrial",
                  },
                  {
                    label: "Technology & Digital",
                    href: "/industries/technology-digital",
                  },
                  {
                    label: "Financial & Professional Services",
                    href: "/industries/financial-professional-services",
                  },
                  {
                    label: "Life Sciences & Specialty Products",
                    href: "/industries/life-sciences-specialty-products",
                  },
                  {
                    label: "Materials & Consumer Industries",
                    href: "/industries/materials-consumer-industries",
                  },
                  {
                    label: "Infrastructure & Business Services",
                    href: "/industries/infrastructure-business-services",
                  },
                  
                ],
              },
              { label: "Work", href: "/work", 
                children: [
                  { label: "Featured Work", href: "/work/featured-work" },
                  { label: "Integrated Case Studies", href: "/work/integrated-case-studies" },
                  { label: "Brand Campaigns", href: "/work/brand-campaigns" },
                  { label: "Digital Experiences", href: "/work/digital-experiences" },
                  { label: "Events & Activations", href: "/work/events-activations" },
                  { label: "Leadership Branding", href: "/work/leadership-branding" },
                  
                ]
               },
              { label: "Perspectives ", href: "/perspectives",
                children: [
                  { label: "The B2B Brief - Blogs", href: "/perspectives/blogs" },
                  { label: "The Leadership Lens – Magazine interviews, publications", href: "/perspectives/publications" },
                  { label: "ImpactX Podcasts", href: "/perspectives/podcasts" },
                  { label: "Probus Playbooks - whitepapers", href: "/perspectives/whitepapers" },
                  
                ]
               },
              { label: "Inside Probus", href: "/inside-probus",
                children: [
                  { label: "Our Story", href: "/inside-probus/about-us" },
                  { label: "What We Believe", href: "/inside-probus/what-we-believe" },
                  { label: "Our People", href: "/inside-probus/our-people" },
                  { label: "Careers", href: "/inside-probus/careers" },
                ]
               },
              { label: "Let's Talk", href: "/contact" },
            ],

            images: [
              "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop",
            ],

            socials: [
              { type: "instagram", href: "#" },
              { type: "twitter", href: "#" },
              { type: "linkedin", href: "#" },
            ],
          }}
        />
      </div>

      <AnimatedRoutes />
      <Footer />
    </BrowserRouter>
  );
}

export default App;
