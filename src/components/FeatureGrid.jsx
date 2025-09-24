import React from "react";
import effectiveImg from "../assets/Effective-min.jpg";
import extractionImg from "../assets/Extraction-min.jpg";
import versatilityImg from "../assets/Versatility-min.jpg";
import beforeImg from "../assets/8319.jpg";
import afterImg from "../assets/2.2-min.jpg";

export default function FeatureDiagonalBoxes() {
  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700&family=Open+Sans&display=swap"
        rel="stylesheet"
      />
      <style>{`
        .features-section {
           position: relative;   /* so ::before stays inside */
  max-width: 1200px;
  margin: 40px auto;
  padding: 0 20px;
  font-family: 'Open Sans', sans-serif;
  color: #25375b;
  z-index: 1;

        }

        .features-section::before {
  content: "";
  position: absolute;
  inset: 0;
  background: #f6eaef3d;
  clip-path: polygon(100% 0, 0 100%, 100% 100%);
  z-index: -1; /* push background behind content */
}
        .feature-item {
          display: flex;
          gap: 48px;
          margin-bottom: 64px;
          align-items: center;
        }
        .feature-item.reverse {
          flex-direction: row-reverse;
        }

        .image-block {
          width: 100%;
          max-width: 500px; /* bigger images on desktop */
          aspect-ratio: 1/1; 
          position: relative;
          border-radius: 18px;
          overflow: hidden;
          flex-shrink: 0;
          background: linear-gradient(135deg, #ff6eb4 0%, #d8007d 100%);
          box-shadow: 0 8px 24px rgba(217, 0, 123, 0.35);
          clip-path: polygon(0 0, 100% 0, 100% 85%, 85% 100%, 0 100%);
          padding: 20px;
          box-sizing: border-box;
        }

        .single-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 12px;
          border: 2.5px solid #fff;
          box-shadow: 0 10px 24px rgba(255, 255, 255, 0.5);
        }

        .feature-text {
          flex-grow: 1;
          max-width: 600px;
          font-size: 1.12rem;
          line-height: 1.57;
          font-weight: 500;
          letter-spacing: -0.014em;
        }

        .feature-title {
          font-family: 'Montserrat', sans-serif;
          font-size: 2rem;
          font-weight: 700;
          color: #324a6d; /* pink titles everywhere */
          margin-bottom: 6px;
          letter-spacing: 0.02em;
          text-transform: uppercase;
          user-select: none;
        }

        .image-block.extraction {
          background: linear-gradient(145deg, #fc88b4 0%, #db0086 100%);
          clip-path: polygon(0 0, 100% 0, 100% 90%, 85% 100%, 0 100%);
          padding: 18px;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .extraction-img-container {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .extraction-inner-img {
          max-width: 100%;
          height: 100%  ;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(255, 255, 255, 0.7);
          border: 2px solid #fff;
          object-fit: cover;
        }
        .extraction-text {
          width: 45%;
          font-weight: 700;
          font-size: 1.1rem;
          color: #fff;
          margin-left: 12px;
          text-align: center;
          line-height: 1.4;
        }

        @media (max-width: 900px) {
          .feature-item {
            flex-direction: column;
            gap: 20px;
            margin-bottom: 40px;
          }
          .feature-item.reverse {
            flex-direction: column;
          }

          .image-block {
            max-width: 100%;
            aspect-ratio: auto;
            clip-path: none;
            border-radius: 14px;
            box-shadow: 0 10px 30px rgba(217, 0, 123, 0.28);
            margin-bottom: 18px;
            padding: 10px;
          }
          .extraction-img-container {
            flex-direction: column;
          }
          .extraction-inner-img {
            width: 100%;
            max-width: 100%;
            margin-bottom: 14px;
          }
          .extraction-text {
            width: 100%;
            text-align: left;
            margin-left: 0;
          }

          .feature-text {
            color: #25375b;
            max-width: 100%;
          }
        }
          
      `}</style>

      <section className="features-section">
        {/* First Item (now only one image) */}
        <div className="feature-item">
          <div className="image-block">
            <img src={afterImg} alt="After" className="single-image" />
          </div>
          <div className="feature-text">
            <div className="feature-title">Pimple? What pimple?</div>
            Dr. Pimple Patch gets to work in just hours—shrinking spots while you sit back and relax.
          </div>
        </div>

        {/* Second Item */}
        <div className="feature-item reverse">
          <div className="image-block extraction">
            <div className="extraction-img-container">
              <img src={extractionImg} alt="Extraction step" className="extraction-inner-img" />
              {/* <div className="extraction-text">
                "Hydrocolloid extracts pus effectively & efficiently"
              </div> */}
            </div>
          </div>
          <div className="feature-text">
            <div className="feature-title">Don’t pick it—patch it.</div>
            Dr. Pimple Patch creates a gentle barrier that protects your skin and keeps your hands off. Let it heal safely—and yes, peeling it off is weirdly satisfying.
          </div>
        </div>

        {/* Third Item */}
        <div className="feature-item">
          <div className="image-block">
            <img src={versatilityImg} alt="Versatility" className="single-image" />
          </div>
          <div className="feature-text">
            <div className="feature-title">Heals gently, works overnight</div>
            Made with medical-grade hydrocolloid, Dr. Pimple Patch absorbs impurities while you sleep. No harsh chemicals—just clean, skin-loving care that's safe for sensitive skin.
          </div>
        </div>
      </section>
    </>
  );
}
