import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./StickySections.css";
import FilamentText from "../FilamentText/FilamentText";
import { color } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

const StickySections = ({ items = [], className = "" }) => {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    const container = containerRef.current;

    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray(".ss-panel");
      const totalSections = sections.length;

      sections.forEach((section, index) => {
        const isLast = index === totalSections - 1;
        const isPreLast = index === totalSections - 2;

        const image = section.querySelector(".ss-image");

        // Sticky section animation
        gsap.to(section, {
          yPercent: -100,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: () => {
              if (isLast) return "top top";
              if (isPreLast) return "bottom top";

              return "bottom+=100% top";
            },
            end: "+=100%",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        // Image animation
        if (image) {
          gsap.fromTo(
            image,
            {
              yPercent: 20,
              //   rotation: 40,
              scale: 0.8,
              //   filter: "contrast(400%)",
            },
            {
              yPercent: -100,
              rotation: 0,
              scale: 1,
              //   filter: "contrast(100%)",
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "max",
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          );
        }
      });
    }, container);

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
    };
  }, [items]);

  return (
    <section ref={containerRef} className={`ss-container ${className}`}>
      {items.map((item, index) => (
        <article
          key={item.id || index}
          className="ss-panel"
          style={{
            backgroundColor: item.backgroundColor,
            color: item.textColor,
          }}
        >
          {item.image && (
            <img
              src={item.image}
              alt={item.alt || item.title}
              className="ss-image"
              onLoad={() => ScrollTrigger.refresh()}
            />
          )}
          <h2 className="ss-title">
            {/* {item.prefix && <span>{item.prefix} </span>} */}
            {/* {item.title} */}
            <FilamentText text={item.title} className="main-heading-2" />
          </h2>
          {item.description && (
            <p className="ss-description">
              <FilamentText text={item.description} />
            </p>
          )}
          <div className="tags">
            {item.tags &&
              item.tags.map((tag, i) => {
                return <span className="glass-btn">{tag}</span>;
              })}
          </div>
          ;
        </article>
      ))}
    </section>
  );
};

export default StickySections;
