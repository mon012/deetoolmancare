import type { Metadata } from "next";
import { MotionImage, PageShell, PinnedFeatureGallery, TestimonialCarousel } from "@/components/site";

export const metadata: Metadata = {
  title: "Adjustable Bulb Changer",
  description: "A patented, heat-resistant adjustable bulb changer for 2–4 inch bulbs, heavy lamps, and hard-to-reach fixtures.",
  alternates: { canonical: "/adjustable-bulb-changer/" },
  openGraph: {
    title: "Adjustable Bulb Changer | DeeToolMan",
    description: "A patented, heat-resistant adjustable bulb changer for 2–4 inch bulbs, heavy lamps, and hard-to-reach fixtures.",
    url: "/adjustable-bulb-changer/",
    images: [{ url: "/media/2019/05/12-cut.jpg", width: 408, height: 545, alt: "DeeToolMan Adjustable Bulb Changer" }],
  },
};

const features = [
  { title: "Built for long-term use", body: "Durable, heat-resistant plastic and silicone support standard screw-in, compact, CFL, and mercury vapor bulbs from 2 to 4 inches.", image: "/media/2019/05/03.jpg", alt: "Bulb changer gripping a standard light bulb", width: 768, height: 1024 },
  { title: "A firm, safer grip", body: "The soft silicone tip holds hot, heavy, or dusty bulbs securely without exposed metal parts.", image: "/media/2019/05/05.jpg", alt: "Silicone grip detail on the bulb changer", width: 768, height: 1024 },
  { title: "Fits a standard pole", body: "Attaches to any standard threaded pole or a 22 mm PVC pole or broomstick. Pole is not included.", image: "/media/2019/05/07.jpg", alt: "Bulb changer attached to an extension pole", width: 768, height: 1024 },
  { title: "Lifetime support", body: "Our customer care team is ready to help. The product is backed by a 100% lifetime warranty.", image: "/media/2019/05/09.jpg", alt: "DeeToolMan bulb changer ready for use", width: 768, height: 1024 },
];

const videos = ["Y7LtOOCQWWY", "JK-O4Mgnd8w", "N-ZWG2-_uS8", "ClKV2BD3q64", "7hcQWIYC1x0", "cmdQQuTGUcE", "7fR0-FJGalk", "WQ9DkH8_zRU"];

export default function AdjustableBulbChanger() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": "https://deetoolmancare.com/adjustable-bulb-changer/#product",
    name: "DeeToolMan Adjustable Bulb Changer",
    description: "A patented, heat-resistant adjustable bulb changer for 2–4 inch bulbs, heavy lamps, and hard-to-reach fixtures.",
    image: ["https://deetoolmancare.com/media/2019/05/12-cut.jpg"],
    gtin13: "8857121904050",
    brand: { "@type": "Brand", name: "DeeToolMan" },
    url: "https://deetoolmancare.com/adjustable-bulb-changer/",
  };
  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <section className="product-hero bulb-hero">
        <div className="product-hero-copy">
          <p className="eyebrow">Patented grip technology</p>
          <h1>Change the bulb.<br /><em>Skip the struggle.</em></h1>
          <p>Adjustable from 2 to 4 inches, with a soft silicone grip built to handle hot, heavy, and dusty bulbs safely.</p>
          <div className="button-row">
            <a className="button button-dark" href="https://amzn.to/45ciK6n" target="_blank" rel="noreferrer">Visit our Amazon brand page</a>
            <a className="text-link" href="#details">See technical details <span aria-hidden="true">↓</span></a>
          </div>
          <p className="availability-note">This item is temporarily unavailable. The button leads to the DeeToolMan brand page until fulfillment resumes.</p>
        </div>
        <div className="product-hero-art">
          <span className="product-orbit" />
          <img src="/media/2019/05/12-cut.jpg" alt="DeeToolMan Adjustable Bulb Changer" width="408" height="545" fetchPriority="high" />
          <div className="art-caption"><span>Adjustable diameter</span><strong>2–4 in</strong></div>
        </div>
      </section>

      <section className="chapter product-story split-story">
        <div><p className="eyebrow">Confident reach</p><h2>A precise grip where hands cannot go.</h2></div>
        <div>
          <p>Our patented deeToolMan™ light bulb changer fits various types of bulbs. It works best with 2–4 inch standard screw-in incandescent bulbs used in homes and mercury vapor lamps used in warehouses or factories.</p>
          <p>There are no exposed metal parts, helping provide a secure grip around the bulb. Always switch off power to the fixture and allow the bulb to cool before use. The product has been extensively tested for reliability and durability.</p>
        </div>
      </section>

      <section className="chapter feature-chapter">
        <PinnedFeatureGallery eyebrow="Designed around the job" title="Four details that change the experience." items={features} />
      </section>

      <section id="details" className="chapter details-grid">
        <MotionImage src="/media/2019/05/1510241536709.jpg" alt="Adjustable bulb changer product detail" width={1070} height={1530} />
        <div className="spec-panel">
          <p className="eyebrow">Technical details</p>
          <h2>Light in the hand.<br />Serious on the job.</h2>
          <dl>
            <div><dt>Item weight</dt><dd>7.4 ounces</dd></div>
            <div><dt>Package dimensions</dt><dd>11.3 × 5.5 × 2.4 inches</dd></div>
            <div><dt>Product EAN</dt><dd>8857121904050</dd></div>
            <div><dt>Pole compatibility</dt><dd>Standard threaded or 22 mm PVC pole</dd></div>
          </dl>
          <aside className="warning"><strong>Important clearance</strong><p>Effective gripping requires approximately 0.5 inch of space between the bulb and its housing. This tool may not be appropriate for recessed sockets.</p></aside>
        </div>
      </section>

      <section className="chapter bulb-types">
        <div className="section-heading-row"><p className="eyebrow">Bulb compatibility</p><h2>One tool.<br />Multiple profiles.</h2></div>
        <div className="bulb-gallery">
          {["03.jpg", "05.jpg", "06.jpg", "07.jpg", "08.jpg", "10.jpg", "09.jpg", "11-cut.jpg", "02.jpg", "04.jpg"].map((src, i) => (
            <div className="bulb-tile" key={src}><img src={`/media/2019/05/${src}`} alt={`Compatible bulb example ${i + 1}`} width={src.endsWith("-cut.jpg") ? 408 : 768} height={src.endsWith("-cut.jpg") ? 545 : 1024} loading="lazy" /></div>
          ))}
        </div>
      </section>

      <section className="chapter video-library">
        <div className="section-heading-row"><p className="eyebrow">See it in motion</p><h2>Demonstrations<br />from real use.</h2></div>
        <div className="video-grid">
          {videos.map((id, i) => <iframe key={id} loading="lazy" src={`https://www.youtube.com/embed/${id}`} title={`Adjustable Bulb Changer demonstration ${i + 1}`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />)}
        </div>
      </section>

      <section className="chapter quote-section">
        <TestimonialCarousel items={[{
          quote: "I had to write a review because this product far exceeded my expectations. Six narrow outdoor fixtures became a simple bulb change instead of a full disassembly.",
          author: "Joyce",
          meta: "Verified purchase on Amazon",
        }]} />
      </section>
    </PageShell>
  );
}
