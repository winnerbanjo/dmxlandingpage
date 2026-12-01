import Image from "next/image";
import { Services } from "@/components/services";
import { TrackingForm } from "@/components/tracking-form";

export default function Home() {
  return (
    <main id="main">
      <section className="hero-stage" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="hero-copy-inner">
            <p className="eyebrow">DMX Logistics · Lagos, Nigeria</p>
            <h1 id="hero-title">Across Nigeria.<br />Across borders.</h1>
            <p className="hero-lede">Send parcels nationwide, bring goods into Nigeria or ship to customers overseas with DMX Logistics.</p>
            <a className="button" href="https://app.mydmx.ng/" target="_blank" rel="noreferrer">Book a delivery <span aria-hidden="true">↗</span></a>
            <a className="hero-app" href="https://app.mydmx.ng/" target="_blank" rel="noreferrer">Already have an account? <span>Open the customer app ↗</span></a>
          </div>
        </div>
        <section className="tracking-wrap" aria-label="Shipment tracking"><div className="wrap"><TrackingForm /></div></section>
        <div className="hero-photo">
          <Image src="/images/delivery-person.jpg" alt="A delivery worker loading parcels for shipment" fill priority sizes="(max-width: 760px) 100vw, 52vw" />
          <span className="photo-note">Moving what matters.</span>
        </div>
      </section>

      <section className="section services-section wrap" id="services">
        <div className="section-heading"><p className="eyebrow">Our services</p><h2>Where are you<br className="desktop-break" /> shipping?</h2></div>
        <div className="services-layout">
          <Services />
          <figure className="services-photo">
            <Image src="/images/seller-workspace.jpg" alt="A small business owner working at her desk" fill sizes="(max-width: 760px) 100vw, 42vw" />
            <figcaption>Shipping support for people and businesses</figcaption>
          </figure>
        </div>
      </section>

      <section className="business-section">
        <div className="business-image"><Image src="/images/dmx-office.jpg" alt="DMX team working in their Lagos office, with parcels ready for dispatch" fill sizes="(max-width: 760px) 100vw, 50vw" /></div>
        <div className="business-copy"><p className="eyebrow">For growing businesses</p><h2>Shipping for<br />your business</h2><p>Whether you send customer orders across Nigeria or coordinate international shipments, talk to DMX about what your business needs.</p><a className="button" href="/contact/#business-shipping">Talk to the team <span aria-hidden="true">↗</span></a></div>
      </section>

      <section className="developer-section wrap" id="developers">
        <div><p className="eyebrow">For developers</p><h2>Connect your platform<br />to DMX</h2></div>
        <div className="developer-info"><p>Explore DMX’s public API collection for shipment, delivery and tracking integrations.</p><a className="text-link" href="https://dmxngapi.postman.co/workspace/Team-Workspace~be3bb2ae-4fbe-4f4b-8cc6-9b1e02a3c57c/collection/30695763-7bc29cbc-f4f9-4f63-aa79-47489e7d06bd?action=share&creator=30695763" target="_blank" rel="noreferrer">View API documentation <span aria-hidden="true">↗</span></a></div>
      </section>

      <section className="testimonial-section">
        <div className="testimonial-inner wrap"><p className="eyebrow">A note from a customer</p><blockquote>“DMX Logistics has been our go-to provider for all our corporate shipping needs.”</blockquote><div className="quote-credit"><span className="quote-rule"></span><span><strong>Ayoola A.</strong><small>Corporate Client</small></span></div></div>
      </section>

      <section className="closing-section wrap"><div><p className="eyebrow">Let’s get it moving</p><h2>Have a shipment<br />in mind?</h2></div><div className="closing-actions"><a className="button" href="https://app.mydmx.ng/" target="_blank" rel="noreferrer">Book a delivery <span aria-hidden="true">↗</span></a><a className="text-link" href="/contact/">Contact DMX <span aria-hidden="true">→</span></a></div></section>
    </main>
  );
}
