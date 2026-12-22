import React from "react";
import IrisScroll from "../../../CaseStudyHero/IrisScroll";

const CaseStudyOne = () => {
  return (
    <>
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
          <h2>Heat, Shot in One Long Exposure.</h2>

          <p>
            Dancers moving through orange light, held open for a full second.
          </p>
        </div>
      </IrisScroll>

      <section className="next-section">
        <h2>Then the rest of the story.</h2>
      </section>
    </>
  );
};

export default CaseStudyOne;
