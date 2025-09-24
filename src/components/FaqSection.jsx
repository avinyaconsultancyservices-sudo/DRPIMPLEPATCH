import React, { useState } from "react";
import "./FaqSection.css";

const faqData = [
  {
    question: "What is hydrocolloid?",
    answer:
      "Hydrocolloid is a medical-grade material originally used in wound care. It works by creating a moist environment and absorbing fluids like oil and pus from the skin. In Dr. Pimple Patch, this ingredient draws out gunk from pimples and helps protect the spot while it heals. As it absorbs, the patch turns white—so you can literally see it working."
  },
  {
    question: "How do I use Dr. Pimple Patch?",
    answer:
      "Dr. Pimple Patch is a clear hydrocolloid sticker that draws out pus and oil while shielding your skin from picking and bacteria. First, cleanse your face and make sure the pimple area is completely dry. Second, apply the patch directly on the blemish. Third, leave it on for 6–8 hours or until it turns white. Finally, peel it off gently—and if the spot needs more time, feel free to apply a fresh patch. You can use it overnight or during the day for invisible healing."
  },
  {
    question: "What kind of pimples does Dr. Pimple Patch work best on?",
    answer:
      "Dr. Pimple Patch is most effective on whiteheads or pimples that have come to a head—when you can see fluid or pus beneath the surface. Since hydrocolloid absorbs moisture, it pulls out the gunk from “ready” pimples. If the patch stays clear, the blemish may not be mature enough yet. For deeper, cystic acne, we recommend consulting a dermatologist for professional care."
  },
  {
    question: "Does Dr. Pimple Patch come in different types?",
    answer:
      "At the moment, Dr. Pimple Patch is designed to do it all. It’s thin enough to wear during the day, strong enough to work overnight, and comes in two sizes—10mm and 12mm—to treat everything from small spots to slightly larger blemishes. There’s no need to choose between types; just pick the size that fits your pimple and let the patch do the rest."
  },
  {
    question: "Can I use Dr. Pimple Patch with acne medication?",
    answer:
      "If you’re using prescription acne treatments, it’s best to check with your dermatologist before combining them with Dr. Pimple Patch. While the patch is drug-free and gentle, your doctor can guide you on what’s safest for your skin."
  },
  {
    question: "What’s the maximum length of time I should wear a patch?",
    answer:
      "We recommend wearing Dr. Pimple Patch for 6 to 8 hours, or until it turns white—whichever comes first. If the patch hasn’t absorbed anything after that time, it may be because the pimple isn’t ready, the fluid is too deep beneath the surface, or the patch didn’t have full contact with the blemish. In some cases, it may take a few applications over a couple of days to draw everything out."
  },
  {
    question: "How is Dr. Pimple Patch different from other acne treatments?",
    answer:
      "• No harsh chemicals or drying ingredients\n• Gentle on sensitive skin\n• Forms a protective shield against bacteria\n• Helps stop touching and picking, which can lead to scarring\n• Visibly works—patch turns white as it absorbs impurities\n• Lightweight, discreet, and easy to use anywhere\n• Made with safe, skin-friendly materials\n• Safe for use during pregnancy and while nursing"
  },
  {
    question: "What should I do after removing the patch?",
    answer:
      "After taking off the patch, gently cleanse your skin with a low pH cleanser to remove any residue. Once your skin is dry, you can follow up with a mild exfoliator if needed, then apply a soothing moisturizer to keep the area hydrated and support healing."
  },
  {
    question: "Is Dr. Pimple Patch cruelty-free?",
    answer:
      "Yes, Dr. Pimple Patch is 100% cruelty-free, vegan-friendly, and latex-free. We never test on animals, and we only work with partners who share the same values. Clear skin should never come at the cost of animal welfare."
  },
  {
    question: "Is Dr. Pimple Patch safe for pregnant women and nursing moms?",
    answer:
      "Yes, Dr. Pimple Patch is free from harsh chemicals, making it a gentle and safe option for pregnant women and nursing moms. However, since every pregnancy is unique, we recommend checking with your doctor before adding any new skincare products to your routine."
  }
];

const FaqSection = () => {
  const [activeIndex, setActiveIndex] = useState(0); // first one open

  const toggle = (index) => {
    if (activeIndex === index) {
      setActiveIndex(null);
    } else {
      setActiveIndex(index);
    }
  };

  return (
    <section className="faq-section">
      <div className="faq-container">
        <h2 className="faq-heading">FAQs</h2>
        {faqData.map((item, index) => (
          <div key={index} className="faq-item">
            <button
              className={`faq-question ${activeIndex === index ? "active" : ""}`}
              onClick={() => toggle(index)}
            >
              {item.question}
              <span className="icon">
                {activeIndex === index ? "−" : "+"}
              </span>
            </button>
            <div
              className={`faq-answer ${
                activeIndex === index ? "open" : ""
              }`}
            >
              <p style={{ whiteSpace: "pre-line" }}>{item.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FaqSection;
