import type { Metadata } from "next";
import "./styles.css";
import { Footer, Header } from "@/components/site-chrome";

export const metadata: Metadata = {
  metadataBase: new URL("https://mydmx.ng"),
  title: {
    default: "DMX Logistics | Across Nigeria. Across borders.",
    template: "%s | DMX Logistics",
  },
  description:
    "Send parcels across Nigeria, bring goods into Nigeria or ship from Nigeria to international destinations with DMX Logistics.",
  openGraph: {
    type: "website",
    siteName: "DMX Logistics",
    title: "DMX Logistics | Across Nigeria. Across borders.",
    description: "Nationwide delivery, imports into Nigeria and international exports.",
    images: [{ url: "/images/delivery-person.jpg", width: 768, height: 512, alt: "A delivery worker handling parcels" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
