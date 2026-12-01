import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About DMX Logistics",
  description: "Learn about DMX Logistics, serving people and businesses from Lagos with nationwide delivery, imports and exports.",
};

export default function About() {
  return (
    <main id="main" className="inner-page">
      <section className="page-hero wrap"><p className="eyebrow">About DMX Logistics</p><h1>Moving shipments<br />with people in mind.</h1><p>DMX Logistics serves individuals, online sellers and corporate clients from Lagos, Nigeria. We help people send parcels within the country, bring goods into Nigeria and ship from Nigeria to international destinations.</p></section>
      <section className="about-feature"><div className="about-feature-photo"><Image src="/images/dmx-office.jpg" alt="DMX team at work in the Lagos office" fill sizes="(max-width: 760px) 100vw, 50vw" /></div><div className="about-feature-copy"><p className="eyebrow">Based in Lagos</p><h2>One partner for local and cross-border shipping.</h2><p>From a personal parcel to regular business shipments, DMX helps coordinate the practical steps that move goods between senders and recipients.</p><a className="text-link" href="/contact/">Get in touch <span aria-hidden="true">→</span></a></div></section>
      <section className="about-services wrap"><p className="eyebrow">What we do</p><h2>Three ways to ship with DMX.</h2><div className="about-service-grid"><article><span>01</span><h3>Within Nigeria</h3><p>Nationwide parcel delivery for individuals and businesses.</p></article><article><span>02</span><h3>Into Nigeria</h3><p>Imports with help coordinating customs clearance and delivery.</p></article><article><span>03</span><h3>From Nigeria</h3><p>Parcels and business shipments to international destinations.</p></article></div></section>
      <section className="simple-cta wrap"><h2>Have a shipment in mind?</h2><div><a className="button" href="https://app.mydmx.ng/" target="_blank" rel="noreferrer">Book a delivery <span aria-hidden="true">↗</span></a><a className="text-link" href="/contact/">Contact DMX <span aria-hidden="true">→</span></a></div></section>
    </main>
  );
}
