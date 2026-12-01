import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact DMX Logistics",
  description: "Contact DMX Logistics for help with a shipment or to discuss shipping for your business.",
};

export default function Contact() {
  return (
    <main id="main" className="inner-page">
      <section className="page-hero wrap"><p className="eyebrow">Contact DMX</p><h1>Let’s get your<br />shipment moving.</h1><p>Choose the kind of help you need and reach the DMX team directly.</p></section>
      <section className="contact-options wrap">
        <article id="shipment-help"><p className="eyebrow">For a current shipment</p><h2>I need help with a shipment</h2><p>Include your shipment ID and a short description so the team can understand what you need.</p><a className="text-link" href="mailto:admin@mydmx.ng?subject=Shipment%20support">Email admin@mydmx.ng <span aria-hidden="true">↗</span></a><a className="secondary-link" href="https://tracking.mydmx.ng/" target="_blank" rel="noreferrer">Track a shipment <span aria-hidden="true">↗</span></a></article>
        <article id="business-shipping"><p className="eyebrow">For business shipping</p><h2>I want to discuss business shipping</h2><p>Tell us about the parcels or international shipments your business needs to move.</p><a className="text-link" href="mailto:admin@mydmx.ng?subject=Business%20shipping%20enquiry">Email our team <span aria-hidden="true">↗</span></a></article>
      </section>
      <section className="offices-section"><div className="wrap"><p className="eyebrow">Visit us</p><h2>DMX offices</h2><div className="office-grid"><article><h3>Lagos office</h3><address>Shop 10, Petrocam Station Mall,<br />Elf Bus Stop, Lekki, Eti-Osa,<br />Lekki 105102</address><a href="https://maps.google.com/?q=Shop+10,+Petrocam+Station+Mall,+Elf+Bus+Stop,+Lekki,+Eti-Osa,+Lekki+105102" target="_blank" rel="noreferrer">Open in Maps ↗</a></article><article><h3>Abuja office</h3><address>9 Santana Close,<br />Wuse 2, Abuja</address></article></div><p className="office-email">Email <a href="mailto:admin@mydmx.ng">admin@mydmx.ng</a></p></div></section>
    </main>
  );
}
