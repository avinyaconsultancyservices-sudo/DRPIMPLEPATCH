import React, { useState, useEffect, useRef } from "react";

const HOW_TO_USE = [
  { title: "Get your skin ready.", desc: "Gently cleanse and let it fully dry before applying." },
  { title: "Stick it on.", desc: "Place the patch directly over the pimple." },
  { title: "Peel and reveal.", desc: "Take it off after 6–8 hours to see the magic." },
];

function AccordionItem({ title, children, open, onClick, itemRef }) {
  return (
    <div className="accordion-item" ref={itemRef}>
      <button className="accordion-header" onClick={onClick}>
        <span>{title}</span>
        <span className={`accordion-icon ${open ? "open" : ""}`}>{open ? "−" : "+"}</span>
      </button>
      <div className={`accordion-body ${open ? "open" : ""}`}>{children}</div>
    </div>
  );
}

export default function InfoContainer() {
  const [open, setOpen] = useState(-1);
  const [isMobile, setIsMobile] = useState(false);

  const accordionRefs = useRef([]);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 900);
    handleResize(); // set initial
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (isMobile) setOpen(0);
    else setOpen(-1);
  }, [isMobile]);

  // Smooth scroll into view on mobile when accordion opens
  useEffect(() => {
    if (isMobile && open >= 0 && accordionRefs.current[open]) {
      accordionRefs.current[open].scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [open, isMobile]);

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <style>{`
        .info-bg {
          background: #fef7fa;
          min-height: 40vh; /* reduced default height */
          padding: 40px 0 20px 0;
          font-family: 'Poppins', sans-serif;
          color: #374060;
          transition: min-height 0.3s ease;
        }
        .info-grid {
          max-width: 1350px;
          margin: 0 auto;
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 48px;
          padding: 0 36px;
          flex-wrap: wrap;
        }
        .info-left { flex: 1 1 55%; min-width: 300px; margin-top: 36px; text-align: left; }
        .info-headline { font-family: 'Poppins', sans-serif; font-size: 2.45rem; font-weight: 700; color: #25375b; max-width: 600px; margin: 0 auto 18px 0; line-height: 1.22; letter-spacing: -.015em; user-select: none; transition: color 0.3s ease; }
        .info-headline:hover { color: #d9007b; }
        .info-accordion { flex: 0 1 500px; min-width: 310px; margin-top: 36px; }
        .accordion-item { background: #fff; border-radius: 12px; box-shadow: 0 4px 12px rgba(217, 0, 123, 0.12); margin-bottom: 18px; overflow: hidden; border: 1.5px solid #f3e5ef; user-select: none; transition: box-shadow 0.3s ease; }
        .accordion-item:hover { box-shadow: 0 8px 24px rgba(217, 0, 123, 0.25); }
        .accordion-header { width: 100%; display: flex; justify-content: space-between; align-items: center; background: transparent; border: none; font-family: 'Poppins', sans-serif; font-size: 1.28em; font-weight: 600; padding: 20px 30px; cursor: pointer; color: #25375b; transition: background-color 0.3s ease, color 0.3s ease; border-radius: 12px; }
        .accordion-header:hover { background-color: #ffe5f3; color: #d9007b; }
        .accordion-icon { font-size: 1.7em; user-select: none; color: #d9007b; transition: transform 0.3s ease; }
        .accordion-icon.open { transform: rotate(180deg); }
        .accordion-body { font-family: 'Poppins', sans-serif; font-size: 1.16em; color: #4a5d7f; padding: 0 30px 0 30px; max-height: 0; overflow: hidden; opacity: 0; transition: max-height 0.4s ease, opacity 0.35s ease, padding 0.35s ease; line-height: 1.5; }
        .accordion-body.open { opacity: 1; max-height: 500px; padding: 20px 30px; }
        .steps-block { display: flex; flex-direction: column; gap: 15px; }
        .step-title { font-family: 'Poppins', sans-serif; font-weight: 600; margin-bottom: 3px; color: #25375b; user-select: none; }
        .step-desc { margin: 0 0 7px 0; font-family: 'Poppins', sans-serif; font-weight: 400; color: #4a5d7f; }
        @media (max-width: 900px) { .info-grid { flex-direction: column; align-items: stretch; padding: 0 6vw; } .info-accordion { margin-top: 30px; min-width: 220px; width: 100%; } }
        @media (max-width: 700px) { .info-bg { padding: 35px 0; } .info-headline { font-size: 1.8rem; } .info-accordion { margin-top: 18px; } }
      `}</style>

      <div
        className="info-bg"
        style={{ minHeight: open === -1 ? "40vh" : "auto" }}
        aria-label="Product Information Section"
      >
        <div className="info-grid">
          <div className="info-left">
            <div className="info-headline" tabIndex={0}>
              It’s not just hype. Dr. Pimple Patch is a top-rated favorite—because it actually works.
            </div>
          </div>
          <div className="info-accordion">
            {["How to Use", "Key Ingredient", "What’s Inside"].map((title, index) => (
              <AccordionItem
                key={index}
                title={title}
                open={open === index}
                onClick={() => setOpen(open === index ? -1 : index)}
                itemRef={(el) => (accordionRefs.current[index] = el)}
              >
                {index === 0 && (
                  <div className="steps-block">
                    {HOW_TO_USE.map((step) => (
                      <div key={step.title}>
                        <div className="step-title">{step.title}</div>
                        <div className="step-desc">{step.desc}</div>
                      </div>
                    ))}
                  </div>
                )}
                {index === 1 && (
                  <div>
                    <b>Hydrocolloid</b>
                    <br />
                    A medical-grade material that gently draws out pus, oil, and impurities from pimples.
                  </div>
                )}
                {index === 2 && (
                  <div>
                    <b>48 Patches Total</b>
                    <br /><br />
                    <b>30 patches</b> (12 mm)
                    <br />
                    <b>18 patches</b> (10 mm)
                    <br />
                    Two sizes to target breakouts big or small — all in one easy-to-use pack.
                  </div>
                )}
              </AccordionItem>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
