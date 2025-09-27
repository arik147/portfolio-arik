export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          &copy; <span id="current-year">{new Date().getFullYear()}</span> Arik Rizki Akbar. Crafted with curiosity and care.
        </p>
        <a href="#top" className="back-to-top" aria-label="Back to top">
          Back to top
        </a>
      </div>
    </footer>
  );
}
