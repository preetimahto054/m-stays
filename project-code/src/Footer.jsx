import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-brand">
          <span className="footer-logo">👋😉</span>
          <span className="footer-brand-name">MahtoStays</span>
        </div>

        <p className="footer-thankyou">
          Thank you for checking out on us! Built with ❤️ by Preeti Mahto.
        </p>

        <div className="footer-links">
          <span>© 2026 MahtoStays, Inc.</span> ·<span>Privacy</span> ·
          <span>Terms</span> ·<span>Sitemap</span>
        </div>

        <div className="footer-contact">
          <p>
            Contact Us: info@mahtostays.com | Follow along for more stays ✨
          </p>
        </div>
      </div>
    </footer>
  );
}
