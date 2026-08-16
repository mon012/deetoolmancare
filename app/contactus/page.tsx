import type { Metadata } from "next";
import Script from "next/script";
import Image from "next/image";
import { PageShell } from "@/components/site";

export const metadata: Metadata = {
  title: "Support and Warranty",
  description: "Contact DeeToolMan customer support, activate your warranty, or ask for help with an order.",
  alternates: { canonical: "/contactus/" },
  openGraph: {
    title: "Support and Warranty | DeeToolMan",
    description: "Contact DeeToolMan customer support, activate your warranty, or ask for help with an order.",
    url: "/contactus/",
    images: [{ url: "/media/2019/05/customer-support-request-desk.jpg", width: 1200, height: 800, alt: "Customer writing a support request at a desk" }],
  },
};

export default function Contact() {
  return (
    <PageShell>
      <section className="support-hero">
        <div className="support-intro">
          <p className="eyebrow">Support that stays with the product</p>
          <h1>Tell us what<br />you need.</h1>
          <p>For customer support or to activate your warranty, send us a message. We aim to respond within 24 hours throughout the week and as quickly as possible during normal business hours.</p>
        </div>
        <div className="support-image"><Image src="/media/2019/05/customer-support-request-desk.jpg" alt="Customer writing a support request at a desk" width={1200} height={800} priority /></div>
      </section>

      <section className="chapter form-section">
        <div className="form-heading"><p className="eyebrow">Start a support request</p><h2>We are ready<br />to help.</h2><p>Include your order ID when available so the team can respond more quickly.</p></div>
        <div className="deftform-shell">
          <div className="deftform" data-form-id="a15cacdd-f857-4f78-8c08-a1141c5e3b81" data-form-width="100%" data-form-align="center" data-form-auto-height="1" />
          <Script src="https://cdn.deftform.com/embed.js" strategy="afterInteractive" />
        </div>
      </section>
    </PageShell>
  );
}
