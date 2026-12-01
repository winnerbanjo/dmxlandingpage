"use client";

import { FormEvent, useState } from "react";

export function TrackingForm() {
  const [error, setError] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const value = new FormData(form).get("tracking-number")?.toString().trim() ?? "";
    if (!value) {
      setError("Enter your shipment ID to continue.");
      (form.elements.namedItem("tracking-number") as HTMLInputElement | null)?.focus();
      return;
    }
    setError("");
    window.location.assign(`https://tracking.mydmx.ng/${encodeURIComponent(value)}`);
  }
  return (
    <form className="tracking-form" onSubmit={submit} noValidate>
      <div className="tracking-copy"><span className="eyebrow">Already sent something?</span><h2>Track a shipment</h2></div>
      <div className="tracking-control">
        <label className="sr-only" htmlFor="tracking-number">Shipment ID</label>
        <input id="tracking-number" name="tracking-number" type="text" autoComplete="off" placeholder="Enter your shipment ID" aria-describedby={error ? "tracking-error" : undefined} onChange={() => error && setError("")} />
        {error && <span id="tracking-error" className="field-error" role="alert">{error}</span>}
      </div>
      <button className="button tracking-submit" type="submit">Track shipment <span aria-hidden="true">→</span></button>
    </form>
  );
}
