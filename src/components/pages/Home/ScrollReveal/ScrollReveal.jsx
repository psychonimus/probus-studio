import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

import "lenis/dist/lenis.css";
import "./ScrollReveal.css";
import FilamentText from "../../../FilamentText/FilamentText";

gsap.registerPlugin(ScrollTrigger);

const ScrollReveal = ({
  items = [],
  className = "",
  smoothScroll = false,
  spacer = "30vh",
  imageHeight = "500px",
}) => {
  const containerRef = useRef(null);
  const archRef = useRef(null);
  const rightRef = useRef(null);

  // Optional Lenis smooth scrolling
  useEffect(() => {
    if (!smoothScroll) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 2,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.off("scroll", ScrollTrigger.update);
      lenis.destroy();
    };
  }, [smoothScroll]);

  // GSAP scroll animations
  useLayoutEffect(() => {
    if (!containerRef.current || !items.length) return;

    const container = containerRef.current;
    const arch = archRef.current;
    const right = rightRef.current;

    const images = gsap.utils.toArray(".scroll-reveal__image", container);

    const wrappers = gsap.utils.toArray(
      ".scroll-reveal__image-wrapper",
      container,
    );

    const getBgColor = (index) => items[index]?.bgColor || "#f9ffe7";

    const mm = gsap.matchMedia();

    // Desktop animation
    mm.add(
      "(min-width: 769px) and (prefers-reduced-motion: no-preference)",
      () => {
        gsap.set(container, {
          backgroundColor: getBgColor(0),
        });

        gsap.set(images, {
          clipPath: "inset(0% 0% 0% 0%)",
          objectPosition: "0% 0%",
        });

        if (images.length < 2) return;

        const mainTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: arch,
            start: "top top",
            end: "bottom bottom",
            pin: right,
            pinSpacing: false,
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        images.forEach((currentImage, index) => {
          const nextImage = images[index + 1];

          if (!nextImage) return;

          const sectionTimeline = gsap.timeline();

          sectionTimeline
            .to(
              container,
              {
                backgroundColor: getBgColor(index + 1),
                duration: 1.5,
                ease: "power2.inOut",
              },
              0,
            )
            .to(
              currentImage,
              {
                clipPath: "inset(0% 0% 100% 0%)",
                objectPosition: "0% 60%",
                duration: 1.5,
                ease: "none",
              },
              0,
            )
            .to(
              nextImage,
              {
                objectPosition: "0% 40%",
                duration: 1.5,
                ease: "none",
              },
              0,
            );

          mainTimeline.add(sectionTimeline);
        });
      },
    );

    // Mobile animation
    mm.add(
      "(max-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        gsap.set(container, {
          backgroundColor: getBgColor(0),
        });

        gsap.set(images, {
          clipPath: "inset(0% 0% 0% 0%)",
          objectPosition: "0% 60%",
        });

        images.forEach((image, index) => {
          // Image parallax animation
          gsap.to(image, {
            objectPosition: "0% 30%",
            ease: "none",
            scrollTrigger: {
              trigger: wrappers[index],
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });

          // Background color transition
          if (index > 0) {
            gsap.fromTo(
              container,
              {
                backgroundColor: getBgColor(index - 1),
              },
              {
                backgroundColor: getBgColor(index),
                ease: "none",
                immediateRender: false,
                scrollTrigger: {
                  trigger: wrappers[index],
                  start: "top 90%",
                  end: "top 40%",
                  scrub: true,
                },
              },
            );
          }
        });
      },
    );

    ScrollTrigger.refresh();

    // Clean up animations and triggers
    return () => {
      mm.revert();
    };
  }, [items]);

  if (!items.length) return null;

  return (
    <section
      ref={containerRef}
      className={`scroll-reveal ${className}`}
      style={{
        "--sr-background": items[0]?.bgColor || "#f9ffe7",
        "--sr-spacer": spacer,
        "--sr-image-height": imageHeight,
      }}
    >
      <div className="mb-12 sm:mb-16 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-100/90 border border-neutral-200/90 text-neutral-800 text-xs font-medium tracking-wide uppercase mb-6 shadow-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse shadow-[0_0_8px_rgba(245,158,11,0.6)]" />
          <span>Works</span>
        </div>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight main-heading text-neutral-950 leading-[1.12]">
          <FilamentText text="Featured" />
          <span className="text-transparent main-heading-accent bg-clip-text bg-gradient-to-r from-amber-600 via-rose-600 to-indigo-600">
            <FilamentText
              text="Projects"
              className="main-heading-accent"
            />
          </span>
        </h2>

        <FilamentText className="mt-5" text="The views are nice. What matters is who applied, who signed, who changed how they saw you." />
        {/* <FilamentText text="fuse art, strategy, and engineering to build category leaders." /> */}

        {/* <p className="mt-5 text-base sm:text-lg text-neutral-600 font-normal leading-relaxed">
                    From visionary identity systems to immersive 3D web environments and
                    digital products, our disciplines fuse art, strategy, and
                    engineering to build category leaders.
                  </p> */}
      </div>

      <div className="scroll-reveal__container">
        

        <div className="scroll-reveal__arch" ref={archRef}>
          {/* Left content */}
          <div className="scroll-reveal__left">
            {items.map((item, index) => (
              <div
                key={item.id || index}
                className="scroll-reveal__info"
                style={{
                  "--sr-order": index * 2,
                }}
              >
                <div className="scroll-reveal__content">
                  <div className="scroll-reveal__top">
                    <div className="scroll-reveal__brand">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="18"
                        viewBox="0 0 16 18"
                        fill="none"
                        aria-hidden="true"
                      >
                        <rect
                          x="0"
                          y="0"
                          width="7"
                          height="5.5"
                          rx="1.2"
                          fill="currentColor"
                        />
                        <rect
                          x="7"
                          y="5.5"
                          width="7"
                          height="5.5"
                          rx="1.2"
                          fill="currentColor"
                        />
                        <rect
                          x="0"
                          y="11"
                          width="7"
                          height="5.5"
                          rx="1.2"
                          fill="currentColor"
                        />
                      </svg>
                      <span>{item.brandName || item.title}</span>
                    </div>

                    <h2 className="scroll-reveal__heading">{item.title}</h2>

                    <p className="scroll-reveal__description">
                      {item.description}
                    </p>
                  </div>

                  {item.stats?.length > 0 && (
                    <div
                      className="scroll-reveal__stats"
                      style={{
                        "--sr-stat-color": item.accentColor || "#ff4500",
                      }}
                    >
                      {item.stats.map((stat, sIdx) => (
                        <div key={sIdx} className="scroll-reveal__stat">
                          <div className="scroll-reveal__stat-value">
                            {stat.value}
                          </div>
                          <div className="scroll-reveal__stat-label">
                            {stat.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Right images */}
          <div className="scroll-reveal__right" ref={rightRef}>
            {items.map((item, index) => (
              <div
                key={item.id || index}
                className="scroll-reveal__image-wrapper"
                style={{
                  "--sr-order": index * 2 + 1,
                  "--sr-z-index": items.length - index,
                }}
              >
                <img
                  src={item.image}
                  alt={item.alt || item.title}
                  className="scroll-reveal__image"
                  decoding="async"
                />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default ScrollReveal;
