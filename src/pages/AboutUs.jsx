// src/pages/AboutUs.jsx
import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

// import your images
import feature1Img from "../assets/Versatility-min.jpg";
import feature2Img from "../assets/Extraction-min.jpg";
import feature3Img from "../assets/Usage-min.jpg";

const AboutUs = () => {
  const features = [
    {
      img: feature1Img,
      title: "Premium Acne Patches",
      desc: "Our patches shrink pimples overnight and reduce redness. Clinically tested for comfort and effectiveness.",
      extra: "Made with hydrocolloid technology, our patches absorb impurities, prevent picking, and accelerate healing.",
      reverse: false,
    },
    {
      img: feature2Img,
      title: "Top-Rated Skincare",
      desc: "Loved by thousands worldwide, our products are dermatologist-approved. Safe and skin-friendly ingredients ensure gentle care.",
      extra: "We focus on combining natural ingredients with modern science to provide results without irritation.",
      reverse: true,
    },
    {
      img: feature3Img,
      title: "Protect & Heal",
      desc: "Prevents picking while accelerating healing, so you wake up with visibly clearer, healthier skin.",
      extra: "Our patches act as a protective shield, maintaining a moist environment to heal faster and prevent scarring.",
      reverse: false,
    },
  ];

  const testimonials = [
    { name: "Sophia L.", text: "These patches are a lifesaver! My skin has never felt better." },
    { name: "Mason K.", text: "Fast results and super easy to use. Highly recommend!" },
    { name: "Olivia P.", text: "Finally a product that actually works overnight!" },
    { name: "Ethan R.", text: "I love how invisible and effective these patches are!" },
    { name: "Emma S.", text: "My go-to solution for sudden breakouts. Amazing!" },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />

      {/* <Header /> */}

      {/* Hero Section */}
      <section className="hero-section">
        <h1>Our Story</h1>
        <p>
          From a simple idea to a trusted skincare brand, we are committed to delivering solutions for clearer, healthier skin.
        </p>
        <p>
          We combine science, care, and sustainability to create products that not only work but also respect your skin and the planet.
        </p>
      </section>

      {/* Feature Sections */}
      <section className="features-section">
        {features.map((f, i) => (
          <div key={i} className={`feature-row ${f.reverse ? "reverse" : ""}`}>
            <div className="feature-img">
              <img src={f.img} alt={f.title} loading="lazy" />
            </div>
            <div className="feature-desc">
              <h2>{f.title}</h2>
              <p>{f.desc}</p>
              <p>{f.extra}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Customer Testimonials */}
      <section className="reviews-section">
        <h2>What Our Customers Say</h2>
        <div className="reviews-container">
          <button className="arrow prev" onClick={prevSlide}>
            &#10094;
          </button>
          {testimonials.map((t, i) => {
            let pos = (i - activeIndex + testimonials.length) % testimonials.length;
            let scale = pos === 0 ? 1 : 0.7; // center bigger
            let opacity = pos === 0 ? 1 : 0.5;
            return (
              <div
                key={i}
                className="review-card"
                style={{
                  transform: `scale(${scale})`,
                  opacity,
                  zIndex: pos === 0 ? 10 : 5,
                  order: pos,
                }}
              >
                <p>"{t.text}"</p>
                <span>- {t.name}</span>
              </div>
            );
          })}
          <button className="arrow next" onClick={nextSlide}>
            &#10095;
          </button>
        </div>
      </section>

      {/* <Footer /> */}

      <style jsx>{`
        * { box-sizing: border-box; }
        body { margin: 0; font-family: 'Poppins', sans-serif; }

        /* Hero Section */
        .hero-section {
          text-align: center;
          padding: 120px 20px 80px;
          background: #fdfdfd;
          border: 1px solid #ddd;
        }
        .hero-section h1 {
          font-size: 4rem;
          font-weight: 700;
          color: #1c2d56;
          margin-bottom: 30px;
        }
        .hero-section p {
          font-size: 1.4rem;
          color: #555;
          max-width: 800px;
          margin: 12px auto;
          line-height: 1.8;
        }

        /* Features Section */
        .features-section {
          max-width: 1400px;
          margin: 40px auto;
          padding: 60px 20px;
          border: 1px solid #ddd;
          border-radius: 12px;
          background: #fff;
        }
        .feature-row {
          display: flex;
          flex-wrap: wrap;
          align-items: stretch;
          margin-bottom: 80px;
        }
        .feature-row.reverse {
          flex-direction: row-reverse;
        }
        .feature-img {
          flex: 1;
          min-width: 400px;
          overflow: hidden;
          border-radius: 12px;
          border: 1px solid #ddd;
        }
        .feature-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 12px;
          transition: transform 0.3s;
        }
        .feature-img img:hover {
          transform: scale(1.03);
        }
        .feature-desc {
          flex: 1;
          padding: 40px 30px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          min-width: 300px;
          border-left: 1px solid #ddd;
          border-right: 1px solid #ddd;
          border-radius: 12px;
        }
        .feature-desc h2 {
          font-size: 2.5rem;
          font-weight: 600;
          color: #1c2d56;
          margin-bottom: 20px;
        }
        .feature-desc p {
          font-size: 1.2rem;
          color: #555;
          line-height: 1.8;
          margin-bottom: 15px;
        }

        /* Reviews Section */
        .reviews-section {
          background: #f9f9f9;
          padding: 80px 20px;
          text-align: center;
          overflow: hidden;
          border: 1px solid #ddd;
        }
        .reviews-section h2 {
          font-size: 2.8rem;
          font-weight: 700;
          color: #1c2d56;
          margin-bottom: 50px;
        }
        .reviews-container {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 30px;
          position: relative;
        }
        .review-card {
          background: #fff;
          padding: 30px 25px;
          border-radius: 12px;
          max-width: 350px;
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
          border: 1px solid #ddd;
          transition: transform 0.5s, opacity 0.5s;
        }
        .review-card p {
          font-size: 1.1rem;
          color: #555;
          line-height: 1.7;
          margin-bottom: 20px;
        }
        .review-card span {
          font-weight: 600;
          color: #1c2d56;
        }

        /* Arrows */
        .arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(255, 255, 255, 0.9);
          border: 1px solid #ddd;
          padding: 10px 15px;
          font-size: 2rem;
          cursor: pointer;
          border-radius: 50%;
          z-index: 20;
          transition: 0.3s;
        }
        .arrow:hover {
          background: #f66ab2;
          color: #fff;
          border-color: #f66ab2;
        }
        .arrow.prev { left: -60px; }
        .arrow.next { right: -60px; }

        @media (max-width: 1024px) {
          .feature-desc h2 { font-size: 2rem; }
          .feature-desc p { font-size: 1.1rem; }
          .arrow.prev { left: -40px; }
          .arrow.next { right: -40px; }
        }

        @media (max-width: 768px) {
          .feature-row { flex-direction: column !important; }
          .feature-row.reverse { flex-direction: column; }
          .feature-desc { padding: 20px 10px; text-align: center; border: none; }
          .feature-img { min-height: 300px; border: 1px solid #ddd; }
          .reviews-container { flex-wrap: wrap; gap: 20px; }
          .arrow { display: none; }
        }

        @media (max-width: 480px) {
          .hero-section h1 { font-size: 2.5rem; }
          .hero-section p { font-size: 1rem; }
          .feature-desc h2 { font-size: 1.8rem; }
          .feature-desc p { font-size: 1rem; }
          .reviews-section h2 { font-size: 2rem; }
        }
      `}</style>
    </>
  );
};

export default AboutUs;
