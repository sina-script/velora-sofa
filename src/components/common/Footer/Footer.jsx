import { useState } from "react";
import "./Footer.css";
import { Link } from "react-router";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="site-footer">
      <div className="footer-container">

        <div className="footer-grid">

          <div className="footer-col brand-col">
            <a href="#home" className="footer-brand">
              <span className="brand-mark">V</span>
              <span className="brand-name">velora</span>
            </a>
            <p className="brand-tagline">
              Timeless beauty and modern design crafted for elegant living space.
            </p>
            <div className="social-links">
              <a href="#instagram" aria-label="Instagram">
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a href="#twitter" aria-label="Twitter">
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
              </a>
              <a href="#facebook" aria-label="Facebook">
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
            </div>
          </div>


          <div className="footer-col">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><a href="#collection">Collection</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#blog">Journal</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>


          <div className="footer-col">
            <h4 className="footer-title">Customer Care</h4>
            <ul className="footer-links">
              <li><a href="#shipping">Shipping Info</a></li>
              <li><a href="#returns">Returns & Exchanges</a></li>
              <li><a href="#faqs">FAQs</a></li>
              <li><a href="#track">Track Order</a></li>
              <li><a href="#support">Support Center</a></li>
            </ul>
          </div>


          <div className="footer-col">
            <h4 className="footer-title">Our Policies</h4>
            <ul className="footer-links">
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms & Conditions</a></li>
              <li><a href="#cookies">Cookie Policy</a></li>
              <li><a href="#accessibility">Accessibility</a></li>
            </ul>
          </div>


          <div className="footer-col newsletter-col">
            <h4 className="footer-title">Subscribe to Our Newsletter</h4>
            <p className="newsletter-desc">
              Get the latest updates and exclusive offers straight to your inbox.
            </p>
            {subscribed ? (
              <p className="subscribe-success">✓ Thank you for subscribing!</p>
            ) : (
              <form onSubmit={handleSubmit} className="newsletter-form">
                <input
                  type="email"
                  placeholder="Your Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit">Subscribe</button>
              </form>
            )}
          </div>
        </div>


        <div className="footer-bottom">
          <p>© 2026 Velora Studio. All rights reserved.</p>
          <div className="bottom-links">
            <a href="#home">Home</a>
            <span>|</span>
            <a href="#about">About</a>
            <span>|</span>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
