import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Compass, Layers, Sparkles } from "lucide-react";
import FilamentText from "../../../FilamentText/FilamentText";
import "./OurPointOfView.css";

gsap.registerPlugin(ScrollTrigger);

const POV_PILLARS = [
  {
    num: "01",
    title: "Industry Intelligence",
    detail: "Translating deep technical & market nuance into sharp positioning.",
    icon: Compass,
  },
  {
    num: "02",
    title: "Creative Thinking",
    detail: "Turning complex engineering breakthroughs into memorable stories.",
    icon: Sparkles,
  },
  {
    num: "03",
    title: "Integrated Marketing",
    detail: "Connecting brand equity directly to measurable business pipeline.",
    icon: Layers,
  },
];

export default function OurPointOfView() {
  const sectionRef = useRef(null);
  const glowRef = useRef(null);
  const quickX = useRef(null);
  const quickY = useRef(null);
  const [activePillar, setActivePillar] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow) return;
    quickX.current = gsap.quickTo(glow, "left", {
      duration: 0.5,
      ease: "power3.out",
    });
    quickY.current = gsap.quickTo(glow, "top", {
      duration: 0.5,
      ease: "power3.out",
    });
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".pov-stagger", {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    quickX.current?.(e.clientX - rect.left);
    quickY.current?.(e.clientY - rect.top);
  };

  return (
    <section
      ref={sectionRef}
      id="our-point-of-view"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="pov-root py-20 sm:py-28 lg:py-32"
    >
      <div className="pov-grid-bg" />
      <div
        ref={glowRef}
        className="pov-cursor-glow hidden lg:block"
        style={{ opacity: hovered ? 1 : 0 }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-row items-stretch">
          {/* Left Vertical Indicator Strip (consistent with AboutFounder) */}
          

          {/* Main Editorial Content */}
          <div className="flex-1">
            <div className="pov-stagger inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-100/90 border border-neutral-200/90 text-neutral-800 text-xs font-medium tracking-[0.16em] uppercase mb-7 shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse shadow-[0_0_8px_rgba(245,158,11,0.6)]" />
              <span>Our Point of View</span>
            </div>

            <h2 className="main-heading text-neutral-950 max-w-5xl">
              <FilamentText text="B2B doesn't have to be" />{" "}
              <FilamentText
                text="boring."
                className="main-heading-accent"
              />
            </h2>

            <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-6">
                <p className="text-xl sm:text-2xl font-medium tracking-tight text-neutral-900 leading-snug">
                  <FilamentText text="Behind every complex product, every engineering breakthrough and every business innovation is a story worth telling." />
                </p>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
                  <FilamentText text="We bring together industry intelligence, creative thinking and integrated marketing to tell those stories, build stronger brands and create business opportunities." />
                </p>

                <Link
                  to="/contact"
                  className="pov-stagger inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.18em] uppercase text-neutral-950 hover:text-amber-600 transition-colors group"
                >
                  <span>Start a Conversation</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>

           
            
          </div>
        </div>
      </div>
    </section>
  );
}
