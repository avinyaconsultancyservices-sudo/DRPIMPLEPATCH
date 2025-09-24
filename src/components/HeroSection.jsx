// src/components/HeroDesign.jsx
import React, { useState, useEffect, useRef } from "react";
import ProductPanel from "./ProductPanel";
// import BasketDrawerStandalone from "./BasketDrawerStandalone";

import mainImg from "../assets/2-min-scaled.png";
import img1 from "../assets/8319.jpg";
import img2 from "../assets/2.2-min.jpg";
import img3 from "../assets/Dr.-Pimple-Patch-Brand-Story-Brand-Focus-Image-5.png";
import img4 from "../assets/Versatility-min.jpg";
import img5 from "../assets/Effective-min.jpg";
import img6 from "../assets/Usage-min.jpg";

const gridImages = [img1, img2, img3, img4, img5, img6];

const HeroDesign = () => {
  const [cartQty, setCartQty] = useState(0);
  const [basketOpen, setBasketOpen] = useState(false);
  const carouselRef = useRef(null);

  // Auto-scroll carousel on mobile
  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    let index = 0;
    const interval = setInterval(() => {
      if (window.innerWidth <= 700) {
        index = (index + 1) % (gridImages.length + 1);
        carousel.scrollTo({
          left: carousel.clientWidth * index,
          behavior: "smooth",
        });
      }
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // handlers for cart
  const addToCart = (qty = 1) => setCartQty((q) => q + qty);
  const removeFromCart = () => setCartQty((q) => Math.max(0, q - 1));
  const removeItem = () => setCartQty(0);

  return (
    <>
      <style>{`
        .hero-layout {
  display: flex;
  justify-content: center;
  gap: 40px;
  align-items: flex-start;
  max-width: 1900px; /* increased from 1300px */
  width: 100%;
  margin: 40px auto;
  padding: 0 24px;
  position: relative;
}
        .hero-images-col {
          flex: 0 0 480px;
          min-width: 320px;
          display: flex;
          flex-direction: column;
          gap: 18px;
        }
        .main-img {
          width: 100%;
          border-radius: 2px;
          box-shadow: 0 2px 16px rgba(222,0,123,0.1);
          margin-bottom: 12px;
          transition: transform 0.2s;
        }
        .main-img:hover {
          transform: scale(1.1); /* zoom effect */
        }
        .grid-imgs {
          display: grid;
          grid-template-columns: 1fr 1fr;
          grid-template-rows: repeat(3, 1fr);
          gap: 12px;
        }
        .grid-img {
          width: 100%;
          aspect-ratio: 1 / 1;
          border-radius: 10px;
          object-fit: cover;
          box-shadow: 0 0 6px rgba(222,0,123,0.08);
        }
        .hero-content-col {
          flex-basis: 500px;
          min-width: 270px;
          position: sticky;
          top: 40px;
          align-self: flex-start;
        }
        @media (max-width: 700px) {
          .hero-layout {
            flex-direction: column;
            align-items: center;
          }
          .hero-images-col {
            flex-direction: row;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            gap: 10px;
            flex: 1;
            padding: 0 10px;
          }
          .main-img, .grid-img {
            flex: 0 0 80%;
            max-width: 80%;
            scroll-snap-align: center;
            height: auto;
            object-fit: contain;
            border-radius: 12px;
          }
          .grid-imgs { display: contents; }
        }
      `}</style>

      <section className="hero-layout">
        <div className="hero-images-col" ref={carouselRef}>
          <img src={mainImg} alt="Main Product" className="main-img" />
          <div className="grid-imgs">
            {gridImages.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`Thumb ${idx + 1}`}
                className="grid-img"
              />
            ))}
          </div>
        </div>

        <div className="hero-content-col">
          <ProductPanel onAddToCart={addToCart} />
        </div>
      </section>

      {/* Drawer + Floating Button */}
      {/* <BasketDrawerStandalone */}
        {/* basketOpen={basketOpen} */}
        {/* setBasketOpen={setBasketOpen} */}
        {/* cartQty={cartQty} */}
        {/* addToCart={addToCart} */}
        {/* removeFromCart={removeFromCart} */}
        {/* removeItem={removeItem} */}
      {/* /> */}
    </>
  );
};

export default HeroDesign;
