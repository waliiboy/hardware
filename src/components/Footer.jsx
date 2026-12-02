import React, { useState } from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const quickLinks = [
    { label: "Get products", to: "/" },
    { label: "Add products", to: "/Addproducts" },
    { label: "Signin", to: "/Signin" },
    { label: "Signup", to: "/Signup" },
    { label: "Videos", to: "/Videos" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ email, message });
    setSubmitted(true);
    setEmail("");
    setMessage("");
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <footer className="kapeche-footer">
      <div className="kapeche-footer-container">
        {/* Column 1: About Us */}
        <div className="kapeche-footer-col">
          <h4 className="kapeche-footer-heading">About Us</h4>
          <p className="kapeche-footer-text">
            Kapeche Enterprises is your trusted supplier for quality hardware
            equipment—providing reliable building, plumbing, and electrical
            materials for contractors and homeowners alike.
          </p>

          <div className="kapeche-social-links">
            {/* Instagram */}
            <a
              href="https://www.instagram.com/waliiboy/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="kapeche-social-icon"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
              </svg>
            </a>

            {/* X (formerly Twitter) */}
            <a
              href="https://x.com/ally_walii"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="kapeche-social-icon"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            {/* TikTok */}
<a
  href="https://www.tiktok.com/waliiboy"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="TikTok"
  className="kapeche-social-icon"
>
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
</a>


          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="kapeche-footer-col">
          <h4 className="kapeche-footer-heading">Quick Links</h4>
          <ul className="kapeche-footer-links">
            {quickLinks.map((item) => (
              <li key={item.to}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Contact Us */}
        <div className="kapeche-footer-col">
          <h4 className="kapeche-footer-heading">Contact Us</h4>
          <form onSubmit={handleSubmit} className="kapeche-footer-form">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="kapeche-footer-input"
            />
            <textarea
              rows="3"
              placeholder="Leave a message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              className="kapeche-footer-textarea"
            />
            <button type="submit" className="kapeche-footer-btn">
              Send Message
            </button>
            {submitted && (
              <p className="kapeche-footer-status">
                Message sent! We will get back to you shortly.
              </p>
            )}
          </form>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="kapeche-footer-bottom">
        <p>© 2026 Kapeche Enterprises. All Rights Reserved | Developed by Walii Ally</p>
      </div>
    </footer>
  );
};

export default Footer;