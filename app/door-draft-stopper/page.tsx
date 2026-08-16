import type { Metadata } from "next";
import Image from "next/image";
import { MotionImage, PageShell, PinnedFeatureGallery, TestimonialCarousel } from "@/components/site";

export const metadata: Metadata = {
  title: "One-Sided Door Draft Stopper",
  description: "A one-sided, refastenable door draft stopper that blocks drafts, noise, dust, light, odors, and insects across hard floors and carpet.",
  alternates: { canonical: "/door-draft-stopper/" },
  openGraph: {
    title: "One-Sided Door Draft Stopper | DeeToolMan",
    description: "A one-sided, refastenable door draft stopper that blocks drafts, noise, dust, light, odors, and insects across hard floors and carpet.",
    url: "/door-draft-stopper/",
    images: [{ url: "/media/2019/06/door-draft-stopper-brown-with-box.jpg", width: 4000, height: 3000, alt: "Brown DeeToolMan door draft stopper with product box" }],
  },
};

const features = [
  { title: "One-sided installation", body: "Fits doors up to 36 or 39 inches and closes gaps up to 1.3 inches with durable foam and attached fabric.", image: "/media/2019/06/door-draft-stopper-fitted-door.jpg", alt: "One-sided draft stopper fitted to a door", width: 4000, height: 3307 },
  { title: "Energy and noise control", body: "Keeps cold air out and heat in while reducing dust, sand, light, insects, odors, and unwanted sound.", image: "/media/2019/06/door-draft-stopper-floor-gap-seal.jpg", alt: "Door draft stopper sealing a floor gap", width: 4000, height: 3000 },
  { title: "Glides across floors", body: "Designed to move over tile, laminate, wood, stone, uneven surfaces, and carpet.", image: "/media/2019/06/door-draft-stopper-moving-across-floor.jpg", alt: "Draft stopper moving across a floor", width: 1222, height: 1340 },
  { title: "Remove and refasten", body: "Adhesive backing and a hook-and-loop fastener move with the door and release easily for cleaning.", image: "/media/2019/05/door-draft-stopper-hook-and-loop-attachment.jpg", alt: "Hook-and-loop attachment detail", width: 4000, height: 3000 },
];

const questions = [
  ["Can you open and close the door with this on?", "Yes. Apply the adhesive to the draft blocker first, then align it along the bottom of the door."],
  ["Will it roll over an indoor doormat?", "It depends on the mat height. Place the tube firmly on the floor before attaching it so it has enough pressure to move with the door."],
  ["What is the product length?", "The available product is 36 inches and can be cut to fit a shorter door. The 39-inch version is temporarily unavailable."],
  ["Will this work on carpet?", "Yes. Set the tube firmly on the floor before attaching the adhesive. It will settle into position during the first few openings."],
];

const variants = [
  { color: "Brown", upc: "759740820262", href: "https://amzn.to/4fsWw4M", swatch: "#6e4d38" },
  { color: "Black", upc: "759740820323", href: "https://amzn.to/3R26RwE", swatch: "#171717" },
  { color: "White", upc: "759740820651", href: "https://amzn.to/4b6jCgp", swatch: "#f2eee7" },
];

export default function DoorDraftStopper() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": "https://deetoolmancare.com/door-draft-stopper/#product",
    name: "DeeToolMan One-Sided Door Draft Stopper",
    description: "A one-sided, refastenable door draft stopper that blocks drafts, noise, dust, light, odors, and insects across hard floors and carpet.",
    image: ["https://deetoolmancare.com/media/2019/06/door-draft-stopper-brown-with-box.jpg"],
    brand: { "@type": "Brand", name: "DeeToolMan" },
    url: "https://deetoolmancare.com/door-draft-stopper/",
    hasVariant: variants.map((variant) => ({
      "@type": "Product",
      name: `36-inch DeeToolMan Door Draft Stopper — ${variant.color}`,
      color: variant.color,
      gtin12: variant.upc,
      offers: { "@type": "Offer", url: variant.href, availability: "https://schema.org/InStock" },
    })),
  };
  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <section className="product-hero door-hero">
        <div className="product-hero-copy">
          <p className="eyebrow">A quieter, more comfortable room</p>
          <h1>Close the gap.<br /><em>Keep comfort in.</em></h1>
          <p>A one-sided draft stopper that moves with your door while helping block cold air, noise, dust, light, odors, and insects.</p>
          <div className="button-row"><a className="button button-dark" href="#buy">Choose your color</a><a className="text-link" href="#how-it-works">How it works <span aria-hidden="true">↓</span></a></div>
        </div>
        <div className="door-hero-art"><Image src="/media/2019/06/door-draft-stopper-brown-with-box.jpg" alt="Brown DeeToolMan door draft stopper with product box" width={4000} height={3000} priority /></div>
      </section>

      <section id="how-it-works" className="chapter product-story split-story">
        <div><p className="eyebrow">One strip, several benefits</p><h2>Improve the room without rebuilding the door.</h2></div>
        <div>
          <p>Safely keep cold drafts out, reduce electricity costs, safeguard your family from invading pests, and block odors, light, dust, or noise.</p>
          <p>deeToolMan created a sturdy, refastenable, weatherproof door insulator that applies quickly and stays with the door as it moves.</p>
        </div>
      </section>

      <section className="chapter lifestyle-split">
        <MotionImage src="/media/2019/06/door-draft-stopper-installed-wood-floor.jpg" alt="Door draft stopper installed along a wooden floor" width={1024} height={684} />
        <div><p className="eyebrow">Protection that follows the door</p><h2>Seal the edge.<br />Keep the flow.</h2><p>For harsh winters or added noise reduction, draft blockers may be used on both sides of the door.</p></div>
      </section>

      <section className="chapter feature-chapter">
        <PinnedFeatureGallery eyebrow="Comfort by design" title="Made to stay useful, not stay in the way." items={features} />
      </section>

      <section id="buy" className="chapter purchase-section">
        <div className="section-heading-row"><p className="eyebrow">36-inch door draft stopper</p><h2>Choose the finish<br />that fits your room.</h2></div>
        <div className="variant-grid">
          {variants.map((variant) => (
            <a className="variant-card" href={variant.href} target="_blank" rel="sponsored noreferrer" key={variant.color}>
              <span className="color-swatch" style={{ background: variant.swatch }} />
              <div><h3>{variant.color}</h3><p>UPC {variant.upc}</p></div>
              <strong>Buy on Amazon ↗</strong>
            </a>
          ))}
        </div>
        <div className="unavailable-panel">
          <div><p className="eyebrow">39-inch range</p><h3>Temporarily unavailable</h3><p>Brown (UPC 759740820491), Black (UPC 759740820378), and Light Beige (UPC 759740820545) will return when fulfillment is ready.</p></div>
          <a className="button button-light" href="https://amzn.to/45ciK6n" target="_blank" rel="sponsored noreferrer">Visit our Amazon brand page</a>
        </div>
        <div className="purchase-guarantee"><strong>Your satisfaction is our priority.</strong><p>The door insulator is backed by a 100% money-back guarantee and prompt, friendly customer service for any issue.</p></div>
      </section>

      <section className="chapter video-feature">
        <div><p className="eyebrow">See the difference</p><h2>Quiet comfort,<br />one door at a time.</h2></div>
        <iframe loading="lazy" src="https://www.youtube.com/embed/C9X0A3kcF3U" title="Door Draft Stopper demonstration" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
      </section>

      <section className="chapter faq-section">
        <div className="faq-heading"><p className="eyebrow">Customer questions</p><h2>Before you<br />install.</h2></div>
        <div className="faq-list">{questions.map(([q, a]) => <details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div>
      </section>

      <section className="chapter quote-section">
        <TestimonialCarousel items={[{
          quote: "It covers large and uneven gaps, and I do not have to worry about one side getting caught. The wood shade matched my floor perfectly.",
          author: "EG",
          meta: "Verified purchase on Amazon",
        }]} />
      </section>
    </PageShell>
  );
}
