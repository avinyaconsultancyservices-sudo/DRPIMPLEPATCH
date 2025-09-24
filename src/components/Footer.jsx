import React from "react";
import { FaInstagram, FaFacebookF, FaTiktok } from "react-icons/fa";

export default function Footer() {
  return (
    <>
      <style>{`
        .footer {
          background: #2b0012; /* deep wine color */
          color: #fff;
          padding: 40px 20px 20px;
          font-family: 'Open Sans', sans-serif;
        }

        .footer-top {
          max-width: 800px;
          margin: 0 auto 40px;
          text-align: left;
        }

        .footer-top h3 {
          font-size: 1.4rem;
          font-weight: 600;
          margin-bottom: 20px;
        }

        .newsletter-form {
          display: flex;
          max-width: 500px;
        }

        .newsletter-form input {
          flex: 1;
          padding: 12px 16px;
          border: none;
          outline: none;
          border-radius: 4px 0 0 4px;
          font-size: 1rem;
        }

        .newsletter-form button {
          background: #f66ab2;
          border: none;
          padding: 12px 24px;
          font-weight: 700;
          font-size: 1rem;
          color: #fff;
          cursor: pointer;
          border-radius: 0 4px 4px 0;
          transition: 0.3s;
        }

        .newsletter-form button:hover {
          background: #d84e92;
        }

        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.2);
          margin-top: 20px;
          padding-top: 20px;
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          font-size: 0.9rem;
          gap: 12px;
        }

        .footer-links {
          display: flex;
          gap: 16px;
        }

        .footer-links a {
          color: #fff;
          text-decoration: none;
          transition: 0.3s;
        }

        .footer-links a:hover {
          color: #f66ab2;
        }

        .footer-socials {
          display: flex;
          gap: 16px;
          font-size: 1.2rem;
        }

        .footer-socials a {
          color: #fff;
          transition: 0.3s;
        }

        .footer-socials a:hover {
          color: #f66ab2;
        }
      `}</style>

      <footer className="footer">
        <div className="footer-top">
          <h3>Stay in touch for monthly newsletters, new products, and deals.</h3>
          <form className="newsletter-form">
            <input type="email" placeholder="Email" required />
            <button type="submit">SEND</button>
          </form>
        </div>

        <div className="footer-bottom">
          <div className="footer-links">
            <a href="#">Refund Policy</a>
            <a href="#">Privacy Policy</a>
          </div>
          <p>© 2025 Lakeville Brands LLC. All Rights Reserved.</p>
          <div className="footer-socials">
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaTiktok /></a>
          </div>
        </div>
      </footer>
    </>
  );
}
