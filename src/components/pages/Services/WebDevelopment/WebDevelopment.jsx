import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  Code2,
  Cpu,
  Gauge,
  Layout,
  Monitor,
  Smartphone,
  Tablet,
  Route,
  RouteOff,
  LayoutArrowRight,
} from "lucide-react";
import AboutHero from "../../About/AboutHero/AboutHero";
import "./WebDevelopment.css";
import StickySections from "../../../StickySections/StickySections";
import IrisScroll from "../../../CaseStudyHero/IrisScroll";

gsap.registerPlugin(ScrollTrigger);

const items = [
  {
    id: 1,
    prefix: "The",
    title: "UX Architecture & Wireframing",
    description:
      "We map user journeys, information hierarchy, and conversion flows before a single pixel is styled-ensuring effortless clarity.",
    image: "/assets/images/ux-card.png",
    backgroundColor: "#e0e0e0",
    textColor: "#ffffff",
    tags: ["User Flows", "IA", "Conversion Mapping"],
  },
  {
    id: 2,
    prefix: "The",
    title: "UI Craft & Design Systems",
    description:
      "Editorial layouts, bespoke micro-components, and token-driven Figma systems built to scale .",
    image: "/assets/images/ui-craft.png",
    backgroundColor: "#e0e0e0",
    textColor: "#ffffff",
    tags: ["Design Tokens", "Modular Systems", "Responsive Grids"],
  },

  {
    id: 3,
    prefix: "The",
    title: "Creative Dev, GSAP & WebGL",
    description:
      "Awwwards-grade motion choreography, smooth Lenis scrolling, and hardware- accelerated WebGL shaders that feel alive at 60fps.",
    image: "/assets/images/webgl.png",
    backgroundColor: "#e0e0e0",
    textColor: "#ffffff",
    tags: ["GSAP Animations", "WebGL", "Interactive Storytelling"],
  },
  {
    id: 4,
    prefix: "The",
    title: "Full-Stack Engineering & CMS",
    description:
      "Clean, semantic React & Next.js architecture paired with headless CMS, edge caching, and sub-second Core Web Vitals.",
    image: "/assets/images/cms.png",
    backgroundColor: "#e0e0e0",
    textColor: "#ffffff",
    tags: ["React/Next.js", "Headless CMS", "Core Web Vitals"],
  },
];

const VIEWPORT_MODES = [
  {
    id: "desktop",
    label: "Desktop",
    width: "100%",
    cols: "3-Col Grid",
    icon: Monitor,
  },
  {
    id: "tablet",
    label: "Tablet",
    width: "74%",
    cols: "2-Col Grid",
    icon: Tablet,
  },
  {
    id: "mobile",
    label: "Mobile",
    width: "44%",
    cols: "1-Col Stack",
    icon: Smartphone,
  },
];

const VITALS = [
  { label: "Performance", score: 99 },
  { label: "Accessibility", score: 100 },
  { label: "Best Practices", score: 100 },
  { label: "SEO", score: 100 },
];

const WEB_CASE_STUDIES = [
  {
    id: "nordic-atelier",
    client: "Nordic Atelier",
    sector: "Luxury Furniture & Spatial Retail",
    year: "2025",
    impact: "+215% Online Conversion",
    scope: "E-Commerce, WebGL Configurator, Headless CMS",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop",
    description:
      "Engineered a tactile digital flagship featuring smooth Lenis scroll, instant product filtering, and a real-time finish previewer.",
  },
  {
    id: "chronos-fintech",
    client: "Chronos Treasury",
    sector: "B2B Fintech Platform",
    year: "2025",
    impact: "0.7s LCP Load Time",
    scope: "Design System, Next.js Marketing Site, Docs",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    description:
      "Replaced a fragmented legacy site with a modular React design system, interactive ROI calculators, and sub-second global edge delivery.",
  },
  {
    id: "forma-arch",
    client: "Forma Architects",
    sector: "Architecture & Urbanism",
    year: "2024",
    impact: "Awwwards SOTD Nominee",
    scope: "Editorial UI, GSAP Transitions, Sanity CMS",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
    description:
      "Crafted a gallery-grade portfolio with asymmetric Swiss grids, fluid page transitions, and effortless project publishing for partners.",
  },
  {
    id: "pulse-health",
    client: "Pulse BioLabs",
    sector: "Preventive Health Tech",
    year: "2024",
    impact: "3.4x Demo Signups",
    scope: "UX Strategy, Interactive Storytelling, React",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
    description:
      "Turned complex clinical diagnostics into a calm, interactive scrollytelling experience that boosted qualified enterprise demos.",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & UX Map",
    duration: "Week 1–2",
    desc: "Technical audit, user flow mapping, and interactive wireframes to lock down conversion architecture early.",
  },
  {
    step: "02",
    title: "Visual & Motion UI",
    duration: "Week 3–4",
    desc: "High-fidelity responsive screens, interactive prototypes, and motion choreography specs in Figma.",
  },
  {
    step: "03",
    title: "Creative Engineering",
    duration: "Week 5–7",
    desc: "Component-driven React build with GSAP, Framer Motion, WebGL accents, and headless CMS integration.",
  },
  {
    step: "04",
    title: "QA & Global Launch",
    duration: "Week 8",
    desc: "Cross-device testing, Core Web Vitals tuning, technical SEO checks, and zero-downtime deployment.",
  },
];

const FAQS = [
  {
    q: "What tech stack do you use for website design and development?",
    a: "We primarily build with React, Next.js, Tailwind CSS, GSAP, Framer Motion, and WebGL—paired with modern headless CMS platforms like Sanity, Contentful, or Strapi depending on your team's workflow.",
  },
  {
    q: "Will our team be able to edit text and images without a developer?",
    a: "Yes. Every site can be wired to an intuitive headless CMS with structured fields, live previews, and modular page blocks so your marketing team can publish updates in minutes.",
  },
  {
    q: "How do you ensure animations don't hurt page speed or SEO?",
    a: "We animate GPU-composited properties, lazy-load heavy media, respect prefers-reduced-motion, and audit every build against Lighthouse Core Web Vitals before launch.",
  },
  {
    q: "Do you handle hosting, domains, and post-launch maintenance?",
    a: "We deploy to edge networks like Vercel, Netlify, or Cloudflare Pages and offer ongoing retainer support for feature iterations, A/B experiments, and performance monitoring.",
  },
];

export default function WebDevelopment() {
  const pageRef = useRef(null);
  const cursorPreviewRef = useRef(null);
  const quickX = useRef(null);
  const quickY = useRef(null);

  const [activePillar, setActivePillar] = useState(items[0]);
  const [viewportMode, setViewportMode] = useState(VIEWPORT_MODES[0]);
  const [hoveredCase, setHoveredCase] = useState(null);
  const [selectedCase, setSelectedCase] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  // GSAP scroll reveals & timeline line
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".wd-reveal").forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      });

      gsap.from(".wd-process-line", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".wd-process-grid",
          start: "top 80%",
          once: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  // GSAP smooth cursor follower for case studies
  useEffect(() => {
    const previewEl = cursorPreviewRef.current;
    if (!previewEl) return;

    quickX.current = gsap.quickTo(previewEl, "x", {
      duration: 0.45,
      ease: "power3.out",
    });
    quickY.current = gsap.quickTo(previewEl, "y", {
      duration: 0.45,
      ease: "power3.out",
    });

    const handleMove = (e) => {
      quickX.current?.(e.clientX + 24);
      quickY.current?.(e.clientY - 105);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div ref={pageRef} className="wd-root">
      {/* ─── 1. ARCHITECTURAL HERO (SHARED DESIGN SYSTEM) ────────────── */}
      {/* <section className="relative pb-20 sm:pb-28 lg:pb-32 border-b border-neutral-200/80">
        <AboutHero
          heading="We Engineer Digital"
          headingAccent="Flagships"
          para={[
            "From interactive brand experiences to high-converting web applications—we fuse editorial UI craft with clean,",
            "60fps engineering that turns visitors into lifelong advocates.",
          ]}
          image="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1600&auto=format&fit=crop"
          video="/assets/images/aboutbg.mp4"
        />
      </section> */}

      <IrisScroll
        text="Every big picture starts as one small point."
        at={6}
        image={{
          src: "https://cdn.21st.dev/assets/mirror/56/568de028f92375c3a70e1ec1a3755c218f95e2a7813d5bd5580195da66bebea6.webp",
          alt: "Dancers moving through orange light",
        }}
        length={2}
        ground="#111111"
        ink="#f2f2f2"
        weight={500}
      >
        <div className="iris-scroll__content">
          <h2>We Engineer Digital Flagships</h2>

          <p>
            From interactive brand experiences to high-converting web
            applications—we fuse editorial UI craft with clean, From interactive
            brand experiences to high-converting web applications—we fuse
            editorial UI craft with clean, 60fps engineering that turns visitors
            into lifelong advocates.
          </p>
        </div>
      </IrisScroll>

      {/* ─── 2. KINETIC MARQUEE STRIP ───────────────────────────────── */}
      <div className="wd-marquee-wrap py-4 select-none">
        <div className="wd-marquee-track items-center gap-10 text-xs sm:text-sm font-medium tracking-[0.2em] uppercase text-neutral-500">
          {[...Array(2)].map((_, loopIdx) => (
            <div key={loopIdx} className="flex items-center gap-10 pr-10">
              <span>Web Architecture</span>
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              <span>Design Systems</span>
              <span className="w-1.5 h-1.5 rounded-full bg-pink-600" />
              <span>GSAP & WebGL Motion</span>
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
              <span>React & Next.js</span>
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              <span>Core Web Vitals</span>
              <span className="w-1.5 h-1.5 rounded-full bg-pink-600" />
              <span>Headless CMS</span>
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            </div>
          ))}
        </div>
      </div>

      {/* ─── 3. INTERACTIVE ENGINEERING & DESIGN LAB ────────────────── */}
      <section
        className="py-20 sm:py-28 lg:py-32"
        style={{ background: "#e0e0e0" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="wd-reveal max-w-3xl mb-14 sm:mb-20">
            <span className="text-xs font-mono tracking-[0.22em] uppercase text-neutral-400">
              (02) — Craft & Engineering
            </span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-neutral-950 font-google leading-[1.08]">
              Every interaction,{" "}
              <span className="wd-serif-italic wd-accent-gradient font-normal">
                tuned
              </span>{" "}
              for speed & delight.
            </h2>
          </div>

          <StickySections items={items} />
        </div>
      </section>

      {/* ─── 4. SELECTED WEB CASE STUDIES (CURSOR PREVIEW) ─────────── */}
      <section
        id="wd-cases"
        className="py-20 sm:py-28 bg-neutral-50/70 border-y border-neutral-200/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="wd-reveal flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div>
              <span className="text-xs font-mono tracking-[0.22em] uppercase text-neutral-400">
                (03) — Selected Digital Builds
              </span>
              <h2 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-neutral-950 font-google">
                Websites built to{" "}
                <span className="wd-serif-italic wd-accent-gradient font-normal">
                  perform
                </span>{" "}
                & convert.
              </h2>
            </div>
            <p className="text-sm text-neutral-500 max-w-xs">
              Hover any row to preview the build. Click to inspect architecture
              and outcomes.
            </p>
          </div>

          <div className="divide-y divide-neutral-200 border-y border-neutral-200 bg-white rounded-2xl overflow-hidden shadow-2xs">
            {WEB_CASE_STUDIES.map((cs, idx) => (
              <div
                key={cs.id}
                onMouseEnter={() => setHoveredCase(cs)}
                onMouseLeave={() => setHoveredCase(null)}
                onClick={() =>
                  setSelectedCase(selectedCase?.id === cs.id ? null : cs)
                }
                className="wd-case-row px-6 sm:px-8 py-6 sm:py-8 cursor-pointer"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  <div className="md:col-span-5 flex items-center gap-4">
                    <span className="text-xs font-mono text-neutral-400">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-950">
                        {cs.client}
                      </h3>
                      <span className="text-xs text-neutral-500">
                        {cs.sector}
                      </span>
                    </div>
                  </div>

                  <div className="md:col-span-4 text-sm text-neutral-600">
                    {cs.scope}
                  </div>

                  <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-4">
                    <span className="px-3 py-1 rounded-full bg-neutral-100 text-neutral-900 text-xs font-semibold">
                      {cs.impact}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-neutral-400" />
                  </div>
                </div>

                <AnimatePresence>
                  {selectedCase?.id === cs.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-6 mt-6 border-t border-neutral-100 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                        <div className="md:col-span-4">
                          <img
                            src={cs.image}
                            alt={cs.client}
                            className="w-full h-44 object-cover rounded-xl"
                          />
                        </div>
                        <div className="md:col-span-8">
                          <span className="text-xs font-mono text-neutral-400 uppercase tracking-widest">
                            Year {cs.year} — Engineering Brief
                          </span>
                          <p className="mt-2 text-base text-neutral-700 leading-relaxed">
                            {cs.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* Floating GSAP Cursor Image Preview (Desktop) */}
        <div
          ref={cursorPreviewRef}
          className="wd-cursor-preview hidden lg:block transition-opacity duration-300"
          style={{
            opacity: hoveredCase ? 1 : 0,
            transform: hoveredCase ? "scale(1)" : "scale(0.92)",
          }}
          aria-hidden="true"
        >
          {hoveredCase && (
            <img
              src={hoveredCase.image}
              alt={hoveredCase.client}
              className="w-full h-full object-cover"
            />
          )}
        </div>
      </section>

      {/* ─── 5. 4-PHASE BUILD TIMELINE ──────────────────────────────── */}
      <section className="py-20 sm:py-28 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="wd-reveal max-w-2xl mb-16">
            <span className="text-xs font-mono tracking-[0.22em] uppercase text-neutral-400">
              (04) — The 8-Week Build Sprint
            </span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-neutral-950 font-google">
              From wireframe to{" "}
              <span className="wd-serif-italic wd-accent-gradient font-normal">
                flagship launch.
              </span>
            </h2>
          </div>

          <div className="wd-process-grid relative">
            <div className="wd-process-line hidden lg:block h-px bg-neutral-200 w-full mb-10" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="wd-reveal group p-6 rounded-2xl border border-neutral-200/80 bg-white hover:border-neutral-950 transition-colors duration-300"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-800 group-hover:bg-neutral-950 group-hover:text-white transition-colors">
                      {item.step}
                    </span>
                    <span className="text-xs font-mono text-neutral-400">
                      {item.duration}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-neutral-950 tracking-tight mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── 6. INTERACTIVE FAQ ACCORDION (EDITORIAL UI) ─────────────── */}
      <section className="py-20 sm:py-28 lg:py-32 bg-[#faf9f6] border-t border-neutral-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 wd-reveal">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-neutral-200/80 shadow-2xs mb-7">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-neutral-800">
                  FAQ
                </span>
              </div>

              <h2
                className="text-4xl sm:text-5xl lg:text-[3.5rem] font-normal tracking-[-0.02em] leading-[1.04] text-neutral-950"
                style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
              >
                Questions?
                <br />
                We are here to help
              </h2>
            </div>

            <div className="lg:col-span-7 divide-y divide-neutral-200/80 border-b border-neutral-200/80">
              {FAQS.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div key={faq.q} className="py-5 sm:py-6">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-baseline gap-4 sm:gap-6">
                        <span
                          className="text-xl sm:text-2xl text-neutral-300 group-hover:text-neutral-500 transition-colors w-6 shrink-0 select-none"
                          style={{
                            fontFamily: "'Instrument Serif', Georgia, serif",
                          }}
                        >
                          {index + 1}
                        </span>
                        <span className="text-sm sm:text-base font-medium text-neutral-900 group-hover:text-neutral-950 transition-colors">
                          {faq.q}
                        </span>
                      </div>

                      <span
                        className={`w-9 h-9 rounded-full bg-white border border-neutral-200/80 shadow-2xs flex items-center justify-center shrink-0 text-neutral-500 group-hover:border-neutral-300 group-hover:text-neutral-900 transition-all duration-300 ${
                          isOpen
                            ? "rotate-180 bg-neutral-950 text-white border-neutral-950"
                            : ""
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.3,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="pl-10 sm:pl-12 pr-12 pt-3 pb-1 text-sm sm:text-[15px] text-neutral-600 leading-relaxed">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
