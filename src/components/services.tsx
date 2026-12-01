"use client";

import { useState } from "react";

const items = [
  { number: "01", title: "Within Nigeria", copy: "Send parcels to customers, colleagues and family across the country.", detail: "For personal deliveries and orders moving between Nigerian cities. Start a booking in the DMX customer app.", action: "Book a delivery", href: "https://app.mydmx.ng/" },
  { number: "02", title: "Into Nigeria", copy: "Bring goods into Nigeria with help coordinating customs clearance and delivery.", detail: "Talk with our team about an incoming shipment, customs clearance and getting it delivered in Nigeria.", action: "Ask about imports", href: "/contact/#shipment-help" },
  { number: "03", title: "From Nigeria", copy: "Send parcels and business shipments from Nigeria to international destinations.", detail: "Tell us about the destination and the shipment you want to send from Nigeria.", action: "Ask about exports", href: "/contact/#business-shipping" },
];

export function Services() {
  const [open, setOpen] = useState(0);
  return (
    <div className="service-list">
      {items.map((item, index) => (
        <article className={`service-item ${open === index ? "is-open" : ""}`} key={item.number}>
          <h3>
            <button aria-expanded={open === index} aria-controls={`service-detail-${index}`} onClick={() => setOpen(open === index ? -1 : index)}>
              <span className="service-number">{item.number}</span><span className="service-title">{item.title}</span><span className="service-toggle" aria-hidden="true">{open === index ? "−" : "+"}</span>
            </button>
          </h3>
          <p className="service-summary">{item.copy}</p>
          <div id={`service-detail-${index}`} className="service-detail" hidden={open !== index}>
            <p>{item.detail}</p><a className="text-link" href={item.href} target={item.href.startsWith("https") ? "_blank" : undefined} rel={item.href.startsWith("https") ? "noreferrer" : undefined}>{item.action} <span aria-hidden="true">↗</span></a>
          </div>
        </article>
      ))}
    </div>
  );
}
