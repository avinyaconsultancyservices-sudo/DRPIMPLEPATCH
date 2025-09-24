// src/pages/PrivacyPolicy.jsx
import React from "react";

const PrivacyPolicy = () => {
  return (
    <div style={{ fontFamily: "Poppins, sans-serif", color: "#1c2d56" }}>
      {/* Hero Section */}
      <section
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "120px 20px 60px",
          backgroundColor: "#fdfdfd",
          borderBottom: "1px solid #eee",
        }}
      >
        <h1 style={{ fontSize: "3rem", fontWeight: 700, marginBottom: "20px" }}>
          Privacy Policy
        </h1>
        <p style={{ maxWidth: "700px", fontSize: "1.1rem", lineHeight: 1.8 }}>
          Your privacy is important to us. This Privacy Policy explains how we
          collect, use, and protect your information when you use our website
          and services.
        </p>
      </section>

      {/* Content Section */}
      <section
        style={{
          maxWidth: "1000px",
          margin: "60px auto",
          padding: "0 20px",
          display: "flex",
          flexDirection: "column",
          gap: "40px",
        }}
      >
        <div style={{ border: "1px solid #eee", borderRadius: "8px", padding: "30px" }}>
          <h2 style={{ fontSize: "1.6rem", fontWeight: 600, marginBottom: "15px" }}>
            Information We Collect
          </h2>
          <p style={{ lineHeight: 1.7 }}>
            We may collect personal information such as your name, email
            address, phone number, and payment details when you interact with
            our website or make a purchase.
          </p>
        </div>

        <div style={{ border: "1px solid #eee", borderRadius: "8px", padding: "30px" }}>
          <h2 style={{ fontSize: "1.6rem", fontWeight: 600, marginBottom: "15px" }}>
            How We Use Your Information
          </h2>
          <p style={{ lineHeight: 1.7 }}>
            The information we collect is used to provide and improve our
            services, process orders, send updates, and ensure a personalized
            experience on our website.
          </p>
        </div>

        <div style={{ border: "1px solid #eee", borderRadius: "8px", padding: "30px" }}>
          <h2 style={{ fontSize: "1.6rem", fontWeight: 600, marginBottom: "15px" }}>
            Data Security
          </h2>
          <p style={{ lineHeight: 1.7 }}>
            We implement appropriate security measures to protect your
            personal information from unauthorized access, disclosure, or
            misuse. Your data is stored securely on our servers.
          </p>
        </div>

        <div style={{ border: "1px solid #eee", borderRadius: "8px", padding: "30px" }}>
          <h2 style={{ fontSize: "1.6rem", fontWeight: 600, marginBottom: "15px" }}>
            Cookies & Tracking
          </h2>
          <p style={{ lineHeight: 1.7 }}>
            We use cookies and similar tracking technologies to enhance your
            browsing experience and analyze website traffic. You can adjust
            your browser settings to refuse cookies if you prefer.
          </p>
        </div>

        <div style={{ border: "1px solid #eee", borderRadius: "8px", padding: "30px" }}>
          <h2 style={{ fontSize: "1.6rem", fontWeight: 600, marginBottom: "15px" }}>
            Third-Party Services
          </h2>
          <p style={{ lineHeight: 1.7 }}>
            We may share your information with trusted third-party service
            providers to assist in operating our website, processing payments,
            or delivering services. These providers are bound by confidentiality
            agreements.
          </p>
        </div>

        <div style={{ border: "1px solid #eee", borderRadius: "8px", padding: "30px" }}>
          <h2 style={{ fontSize: "1.6rem", fontWeight: 600, marginBottom: "15px" }}>
            Contact Us
          </h2>
          <p style={{ lineHeight: 1.7 }}>
            If you have any questions about this Privacy Policy or how we
            handle your data, please contact us at:
            <br />
            <strong>Email:</strong> support@drpimplepatch.com
            <br />
            {/* <strong>Phone:</strong> +91 12345 67890 */}
          </p>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
