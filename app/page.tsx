import type { Metadata } from "next";
import Image from "next/image";
import { MotionImage, PageShell, RetailMarquee, ScrubbedCopy, TestimonialCarousel } from "@/components/site";

export const metadata: Metadata = {
  description: "Discover DeeToolMan patented home-improvement tools, including the Adjustable Bulb Changer and One-Sided Door Draft Stopper.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "DeeToolMan | Smart tools for everyday home fixes",
    description: "Discover patented home-improvement tools designed to make awkward jobs safer, faster, and easier.",
    url: "/",
    images: [{ url: "/media/2019/06/door-draft-stopper-installed-wood-floor.jpg", width: 1024, height: 684, alt: "DeeToolMan one-sided door draft stopper" }],
  },
};

const testimonials = [
  {
    quote: "It far exceeded my expectations. I could finally remove and replace bulbs in six narrow outdoor fixtures without taking them apart.",
    author: "Joyce",
    meta: "Verified purchase on Amazon",
  },
  {
    quote: "It covers large and uneven gaps, moves cleanly with the door, and the wood shade matched my floor perfectly.",
    author: "EG",
    meta: "Verified purchase on Amazon",
  },
];

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": "https://deetoolmancare.com/#organization", name: "DeeToolMan", url: "https://deetoolmancare.com/", logo: "https://deetoolmancare.com/media/2019/06/deetoolman-logo.png" },
      { "@type": "WebSite", "@id": "https://deetoolmancare.com/#website", url: "https://deetoolmancare.com/", name: "DeeToolMan", publisher: { "@id": "https://deetoolmancare.com/#organization" } },
    ],
  };
  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <section className="hero home-hero">
        <div className="hero-glow" />
        <div className="hero-copy">
          <p className="eyebrow">Designed in Thailand. Patented worldwide.</p>
          <h1 className="wide-heading">Everyday tools,<br />engineered <em>better.</em></h1>
          <p className="hero-lede">DeeToolMan creates practical home-improvement products that make awkward jobs safer, faster, and easier.</p>
          <div className="button-row">
            <a className="button button-dark" href="#products">Explore products</a>
            <a className="text-link" href="/contactus/">Activate warranty <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="hero-product hero-product-main">
          <Image src="/media/2019/06/door-draft-stopper-installed-wood-floor.jpg" alt="DeeToolMan one-sided door draft stopper" width={1024} height={684} priority />
        </div>
        <div className="hero-product hero-product-secondary">
          <Image src="/media/2019/05/adjustable-bulb-changer-product-photo.jpg" alt="DeeToolMan adjustable bulb changer" width={408} height={545} loading="lazy" />
        </div>
        <p className="hero-side-note">Two focused tools. Dozens of frustrating jobs solved.</p>
      </section>

      <RetailMarquee />

      <section className="chapter brand-statement">
        <p className="eyebrow">Made for real homes</p>
        <ScrubbedCopy>deeToolMan™ is a home improvement brand from Thailand, recognized for functional and effective design with patents obtained in more than 39 countries.</ScrubbedCopy>
      </section>

      <section id="products" className="chapter product-bento">
        <div className="bento-intro">
          <p className="eyebrow">Purpose-built essentials</p>
          <h2>Less struggle.<br />More done.</h2>
          <p>Each DeeToolMan product starts with a small daily frustration and ends with a precise, durable solution.</p>
          <a className="text-link" href="/contactus/">Questions before buying? <span aria-hidden="true">↗</span></a>
        </div>

        <a className="product-card bulb-card" href="/adjustable-bulb-changer/">
          <div className="card-image"><Image src="/media/2019/05/adjustable-bulb-changer-thumbnail.jpg" alt="Adjustable Bulb Changer" width={570} height={570} loading="lazy" /></div>
          <div className="card-copy"><span>Reach. Grip. Replace.</span><h3>Adjustable Bulb Changer</h3><b aria-hidden="true">↗</b></div>
        </a>

        <a className="product-card door-card" href="/door-draft-stopper/">
          <div className="card-image"><Image src="/media/2019/06/door-draft-stopper-product-thumbnail.jpg" alt="One-Sided Door Draft Stopper" width={550} height={550} loading="lazy" /></div>
          <div className="card-copy"><span>Seal gaps in seconds.</span><h3>Door Draft Stopper</h3><b aria-hidden="true">↗</b></div>
        </a>
      </section>

      <section className="chapter proof-section">
        <div className="section-heading-row"><p className="eyebrow">What customers noticed</p><h2>Simple tools.<br />Immediate relief.</h2></div>
        <div className="proof-media"><MotionImage src="/media/2019/05/bright-modern-home-interior.jpg" alt="A bright, comfortable modern home" width={1200} height={800} /></div>
        <TestimonialCarousel items={testimonials} />
      </section>
    </PageShell>
  );
}
