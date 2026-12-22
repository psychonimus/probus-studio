import React, { useState, useRef, useEffect } from "react";
import "./BlogsList.css";
import FilamentText from "../../../FilamentText/FilamentText";

const BlogsData = [
  {
    id: "01",
    badge: "Digital Marketing",
    image: "/assets/images/blog-1.jpg",
    title: "Digital Marketing & Brand Growth",
    description:
      "Driving measurable business growth through data-driven marketing strategies, targeted campaigns, and meaningful audience engagement.",
  },
  {
    id: "02",
    badge: "Brand Reputation",
    image: "/assets/images/blog-2.jpg",
    title: "Strategic PR & Brand Reputation",
    description:
      "Building brand credibility through strategic media relations, impactful storytelling, reputation management, and corporate communications.",
  },
  {
    id: "03",
    badge: "Content Strategy",
    image: "/assets/images/blog-3.jpg",
    title: "Social Media & Content Strategy",
    description:
      "Creating compelling digital experiences through engaging content, creative campaigns, community building, and social media strategies.",
  },
  {
    id: "04",
    badge: "Brand Storytellings",
    image: "/assets/images/blog-4.jpg",
    title: "The Power of Brand Storytelling",
    description:
      "Transforming brand narratives into meaningful connections through authentic storytelling, creative communication, and impactful visual experiences.",
  },
  {
    id: "05",
    badge: "Performance Marketings",
    image: "/assets/images/blog-5.jpg",
    title: "Performance Marketing & ROI",
    description:
      "Maximizing digital investments through targeted advertising, conversion optimization, audience insights, and measurable marketing outcomes.",
  },
];

const BlogsList = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(3);
  const viewportRef = useRef(null);

  // Update visible items count based on screen resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 768) {
        setItemsPerPage(1);
      } else if (window.innerWidth <= 1024) {
        setItemsPerPage(2);
      } else {
        setItemsPerPage(3);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = Math.max(0, BlogsData.length - itemsPerPage);

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  // Calculate translation percentage or pixel displacement
  // Card width is (100% - gap*(visible-1)) / visible, plus 24px gap
  const stepPercent = 100 / itemsPerPage;
  // Account for gap of 24px
  const translateX = `calc(-${currentIndex * stepPercent}% - ${currentIndex * (24 / itemsPerPage)}px)`;

  return (
    <section className="os-light-section pt-5" aria-label="Our Core Services">
      <div className="os-light-container">
        {/* ── Header ── */}
        <div className="os-light-header" data-reveal-group>
          <div className="mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-100/90 border border-neutral-200/90 text-neutral-800 text-xs font-medium tracking-wide uppercase mb-6 shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse shadow-[0_0_8px_rgba(245,158,11,0.6)]" />
              <span>INSIGHTS</span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold main-heading tracking-tight text-neutral-950 leading-[1.12]">
              <FilamentText text="Ideas, Insights &" />
              <FilamentText
                text="Perspectives"
                className="main-heading-accent"
              />
            </h2>

            {/* <p className="mt-5 body-font sm:text-lg text-neutral-600 font-normal leading-relaxed max-w-2xl mx-auto">
                   
                    <p>A glimpse into the identities, digital platforms, and generative experiences we architect for visionaries and category-defining brands.</p>
                  </p> */}
          </div>

          <div className="os-light-header-right">
            <button
              className="os-light-nav-btn"
              onClick={handlePrev}
              disabled={currentIndex === 0}
              aria-label="Previous service slide"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              className="os-light-nav-btn"
              onClick={handleNext}
              disabled={currentIndex >= maxIndex}
              aria-label="Next service slide"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>

        {/* ── Carousel Viewport ── */}
        <div className="os-light-viewport" ref={viewportRef}>
          <div
            className="os-light-track"
            style={{ transform: `translateX(${translateX})` }}
          >
            {BlogsData.map((svc) => (
              <div className="os-light-card" key={svc.id}>
                <div className="os-light-card-img-wrap">
                  <img
                    src={svc.image}
                    alt={svc.title}
                    className="os-light-card-img"
                  />
                  <span className="os-light-card-badge">{svc.badge}</span>
                </div>
                <div className="os-light-card-body">
                  <h3 className="os-light-card-title">{svc.title}</h3>
                  <p className="os-light-card-desc">{svc.description}</p>
                  <div className="os-light-card-footer">
                    <span>Learn more</span>
                    <span className="os-light-card-arrow">→</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Bottom Bar: Indicators & CTA ── */}
        <div className="os-light-bottom-bar">
          <div className="os-light-dots">
            {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
              <button
                key={idx}
                className={`os-light-dot${currentIndex === idx ? " active" : ""}`}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* <a href="#services" className="os-light-all-cta">
            <span>Explore All Capabilities</span>
            <span className="cta-arrow">→</span>
          </a> */}
        </div>
      </div>
    </section>
  );
};

export default BlogsList;
