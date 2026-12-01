import Image from "next/image";

const API_URL = "https://dmxngapi.postman.co/workspace/Team-Workspace~be3bb2ae-4fbe-4f4b-8cc6-9b1e02a3c57c/collection/30695763-7bc29cbc-f4f9-4f63-aa79-47489e7d06bd?action=share&creator=30695763";

export function Header() {
  return (
    <header className="site-header">
      <div className="header-inner wrap">
        <a className="brand" href="/" aria-label="DMX Logistics home">
          <Image src="/images/dmx-logo.png" width={432} height={143} alt="DMX Logistics" priority />
        </a>
        <details className="mobile-nav">
          <summary aria-label="Open navigation menu"><span></span><span></span></summary>
          <nav aria-label="Mobile navigation">
            <a href="/#services">Services</a><a href="/about/">About</a>
            <a href="/#developers">Developers</a><a href="/contact/">Contact</a>
            <a href="https://app.mydmx.ng/" target="_blank" rel="noreferrer">Customer app <span aria-hidden="true">↗</span></a>
          </nav>
        </details>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="/#services">Services</a><a href="/about/">About</a>
          <a href="/#developers">Developers</a><a href="/contact/">Contact</a>
        </nav>
        <div className="header-actions">
          <a className="app-link" href="https://app.mydmx.ng/" target="_blank" rel="noreferrer">Customer app <span aria-hidden="true">↗</span></a>
          <a className="button button-small" href="https://app.mydmx.ng/" target="_blank" rel="noreferrer">Book a delivery <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="brand" href="/" aria-label="DMX Logistics home"><Image src="/images/dmx-logo.png" width={432} height={143} alt="DMX Logistics" /></a>
            <p>Logistics for people and businesses shipping from Lagos to Nigeria and the world.</p>
          </div>
          <div className="footer-col"><h2>Services</h2><a href="/#services">Within Nigeria</a><a href="/#services">Into Nigeria</a><a href="/#services">From Nigeria</a></div>
          <div className="footer-col"><h2>Company</h2><a href="/about/">About DMX</a><a href="/contact/">Contact</a><a href="https://app.mydmx.ng/" target="_blank" rel="noreferrer">Customer app <span aria-hidden="true">↗</span></a></div>
          <div className="footer-col"><h2>Developers</h2><a href={API_URL} target="_blank" rel="noreferrer">API documentation <span aria-hidden="true">↗</span></a><a href="https://tracking.mydmx.ng/" target="_blank" rel="noreferrer">Track a shipment <span aria-hidden="true">↗</span></a></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} DMX Logistics</span><a href="mailto:admin@mydmx.ng">admin@mydmx.ng</a><a href="https://www.instagram.com/dmxng/" target="_blank" rel="noreferrer">Instagram <span aria-hidden="true">↗</span></a><span>Lagos, Nigeria</span></div>
      </div>
    </footer>
  );
}
