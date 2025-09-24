// src/pages/HowToUse.jsx
import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

// Import step images
import step1Img from "../assets/Versatility-min.jpg";
import step2Img from "../assets/Extraction-min.jpg";
import step3Img from "../assets/Usage-min.jpg";

const HowToUse = () => {
  const steps = [
    {
      img: step1Img,
      title: "Clean Your Skin",
      desc: "Wash your face with a gentle cleanser and pat dry. Make sure the area is clean and dry before applying the patch.",
      reverse: false,
    },
    {
      img: step2Img,
      title: "Apply the Patch",
      desc: "Place the patch directly on the pimple. Make sure it sticks properly. Leave it overnight for best results.",
      reverse: true,
    },
    {
      img: step3Img,
      title: "Remove and Reveal",
      desc: "Gently remove the patch in the morning. Watch the pimple shrink and redness reduce, leaving your skin clearer.",
      reverse: false,
    },
  ];

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />

      {/* <Header /> */}

      {/* Hero Section */}
      <section className="hero-section">
        <h1>How To Use</h1>
        <p>
          Follow these simple steps to get the best results with our acne patches.
        </p>
      </section>

      {/* Steps Section */}
      <section className="steps-section">
        {steps.map((s, i) => (
          <div key={i} className={`step-row ${s.reverse ? "reverse" : ""}`}>
            <div className="step-img">
              <img src={s.img} alt={s.title} loading="lazy" />
            </div>
            <div className="step-desc">
              <h2>{s.title}</h2>
              <p>{s.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* <Footer /> */}

      <style jsx>{`
        * { box-sizing: border-box; }
        body { margin: 0; font-family: 'Poppins', sans-serif; }

        /* Hero Section */
        .hero-section {
          text-align: center;
          padding: 100px 20px 60px;
          background: #fdfdfd;
          border: 1px solid #ddd;
        }
        .hero-section h1 {
          font-size: 4rem;
          font-weight: 700;
          color: #1c2d56;
          margin-bottom: 25px;
        }
        .hero-section p {
          font-size: 1.4rem;
          color: #555;
          max-width: 700px;
          margin: 0 auto;
          line-height: 1.8;
        }

        /* Steps Section */
        .steps-section {
          max-width: 1400px;
          margin: 40px auto;
          padding: 50px 20px;
          border: 1px solid #ddd;
          border-radius: 12px;
          background: #fff;
        }
        .step-row {
          display: flex;
          flex-wrap: wrap;
          align-items: stretch;
          margin-bottom: 80px;
        }
        .step-row.reverse {
          flex-direction: row-reverse;
        }
        .step-img {
          flex: 1;
          min-width: 400px;
          overflow: hidden;
          border-radius: 12px;
          border: 1px solid #ddd;
        }
        .step-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 12px;
          transition: transform 0.3s;
        }
        .step-img img:hover {
          transform: scale(1.03);
        }
        .step-desc {
          flex: 1;
          padding: 30px 25px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          min-width: 300px;
          border-left: 1px solid #ddd;
          border-right: 1px solid #ddd;
          border-radius: 12px;
        }
        .step-desc h2 {
          font-size: 2.5rem;
          font-weight: 600;
          color: #1c2d56;
          margin-bottom: 20px;
        }
        .step-desc p {
          font-size: 1.2rem;
          color: #555;
          line-height: 1.8;
        }

        @media (max-width: 1024px) {
          .step-desc h2 { font-size: 2rem; }
          .step-desc p { font-size: 1.1rem; }
        }

        @media (max-width: 768px) {
          .step-row { flex-direction: column !important; }
          .step-row.reverse { flex-direction: column; }
          .step-desc { padding: 20px 10px; text-align: center; border: none; }
          .step-img { min-height: 250px; }
        }

        @media (max-width: 480px) {
          .hero-section h1 { font-size: 2.5rem; }
          .hero-section p { font-size: 1rem; }
          .step-desc h2 { font-size: 1.8rem; }
          .step-desc p { font-size: 1rem; }
        }
      `}</style>
    </>
  );
};

export default HowToUse;
