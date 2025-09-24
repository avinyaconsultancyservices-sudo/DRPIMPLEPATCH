import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import InfoContainer from "./components/InfoContainer";
import FeatureGrid from "./components/FeatureGrid";
import FaqSection from "./components/FaqSection";
import Footer from "./components/Footer";
import AboutUs from "./pages/AboutUs";
import HowToUse from "./pages/HowToUse";
import PrivacyPolicy from "./pages/PrivacyPolicy";


function App() {
  const [basketOpen, setBasketOpen] = useState(false);
  const [cartQty, setCartQty] = useState(1);

  const addToCart = (qty) => setCartQty((prev) => prev + qty);
  const removeFromCart = () => setCartQty((prev) => Math.max(0, prev - 1));
  const removeItem = () => setCartQty(0);

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />

      <Router>
        <Header />

        <Routes>
          {/* Home Page */}
          <Route
            path="/"
            element={
              <>
                <HeroSection />
                <InfoContainer />
                <FeatureGrid />
                <FaqSection />
              </>
            }
          />

          {/* About Us Page */}
          <Route path="/about" element={<AboutUs />} />

          {/* How To Use Page */}
          <Route path="/how-to-use" element={<HowToUse />} />
        
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />

        </Routes>

        

        <Footer />
      </Router>
    </>
  );
}

export default App;
