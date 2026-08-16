"use client";

import { useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const productLinks = [
  { href: "/adjustable-bulb-changer/", label: "Adjustable Bulb Changer" },
  { href: "/door-draft-stopper/", label: "Door Draft Stopper" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isProductActive = productLinks.some((item) => pathname === item.href);

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="nav-shell">
        <Link href="/" className="brand" aria-label="DeeToolMan home">
          <Image src="/media/2019/06/deetoolman-logo.png" alt="DeeToolMan" width={298} height={75} priority />
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          <Link className={pathname === "/" ? "is-active" : ""} href="/">Home</Link>
          <details className="product-menu">
            <summary className={isProductActive ? "is-active" : ""}>
              Products <span aria-hidden="true">+</span>
            </summary>
            <div className="product-popover">
              {productLinks.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
            </div>
          </details>
          <a className={pathname === "/contactus/" ? "is-active" : ""} href="/contactus/">Support</a>
        </nav>

        <a className="nav-cta" href="/door-draft-stopper/#buy">Shop products</a>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav">
          <span>{open ? "Close" : "Menu"}</span>
        </button>
      </div>

      <nav id="mobile-nav" className={`mobile-nav ${open ? "is-open" : ""}`} aria-label="Mobile navigation">
        <Link href="/">Home</Link>
        {productLinks.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        <a href="/contactus/">Support & warranty</a>
      </nav>
    </header>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-cta">
        <p>Built for the jobs hands cannot reach.</p>
        <h2>Make the everyday fix feel effortless.</h2>
        <div className="button-row">
          <a className="button button-light" href="/door-draft-stopper/#buy">Shop DeeToolMan</a>
          <a className="text-link light" href="/contactus/">Get product support <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="footer-grid">
        <Link href="/" className="footer-brand"><Image src="/media/2019/06/deetoolman-logo.png" alt="DeeToolMan" width={298} height={75} loading="lazy" /></Link>
        <div>
          <p className="footer-heading">Products</p>
          <a href="/adjustable-bulb-changer/">Bulb Changer</a>
          <a href="/door-draft-stopper/">Door Draft Stopper</a>
        </div>
        <div>
          <p className="footer-heading">Customer care</p>
          <a href="/contactus/">Support & warranty</a>
          <a href="/privacy/">Privacy Policy</a>
          <a href="/terms/">Terms and Conditions</a>
        </div>
        <p className="copyright">© {currentYear} DeeToolMan™</p>
      </div>
    </footer>
  );
}

export function PageShell({ children }: { children: React.ReactNode }) {
  return <><Header /><main id="main-content" className="page-shell">{children}</main><Footer /></>;
}

export function MotionImage({ src, alt, width, height, className = "" }: { src: string; alt: string; width: number; height: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const image = ref.current?.querySelector("img");
    if (!image) return;
    gsap.fromTo(image, { yPercent: -5, scale: 1.08 }, {
      yPercent: 5,
      ease: "none",
      scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true },
    });
  }, { scope: ref });
  return <div ref={ref} className={`motion-image ${className}`}><Image src={src} alt={alt} width={width} height={height} loading="lazy" /></div>;
}

export function ScrubbedCopy({ children }: { children: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = children.split(" ");
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.fromTo(ref.current?.querySelectorAll("span") ?? [], { opacity: 0.16 }, {
      opacity: 1,
      stagger: 0.04,
      ease: "none",
      scrollTrigger: { trigger: ref.current, start: "top 82%", end: "bottom 48%", scrub: true },
    });
  }, { scope: ref });
  return <p ref={ref} className="scrubbed-copy">{words.map((word, i) => <span key={`${word}-${i}`}>{word} </span>)}</p>;
}

export type FeatureItem = { title: string; body: string; image: string; alt: string; width: number; height: number };

export function PinnedFeatureGallery({ eyebrow, title, items }: { eyebrow: string; title: string; items: FeatureItem[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 960px) and (prefers-reduced-motion: no-preference)", () => {
      const pinTrigger = ScrollTrigger.create({
        trigger: ref.current,
        start: "top 12%",
        end: "bottom bottom",
        pin: heading.current,
        pinSpacing: false,
      });
      const panels = gsap.utils.toArray<HTMLElement>(".feature-panel", ref.current);
      const panelTriggers = panels.map((panel, index) => ScrollTrigger.create({
        trigger: panel,
        start: "top center",
        end: "bottom center",
        onEnter: () => setActive(index),
        onEnterBack: () => setActive(index),
      }));
      return () => {
        pinTrigger.kill();
        panelTriggers.forEach((trigger) => trigger.kill());
      };
    });
    return () => mm.revert();
  }, { scope: ref, dependencies: [items.length] });

  const focusPanel = (index: number) => {
    setActive(index);
    ref.current?.querySelectorAll<HTMLElement>(".feature-panel")[index]?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div className="pinned-gallery" ref={ref}>
      <div className="pinned-heading" ref={heading}>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        <div className="feature-tabs" role="tablist" aria-label={`${eyebrow} features`}>
          {items.map((item, index) => (
            <button
              className={`feature-tab ${active === index ? "is-active" : ""}`}
              type="button"
              role="tab"
              aria-selected={active === index}
              onClick={() => focusPanel(index)}
              key={item.title}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{item.title}</strong>
            </button>
          ))}
        </div>
      </div>
      <div className="feature-stack">
        {items.map((item) => (
          <article className="feature-panel" role="tabpanel" key={item.title}>
            <div className="feature-media"><Image src={item.image} alt={item.alt} width={item.width} height={item.height} loading="lazy" /></div>
            <div><h3>{item.title}</h3><p>{item.body}</p></div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function TestimonialCarousel({ items }: { items: { quote: string; author: string; meta: string }[] }) {
  const [index, setIndex] = useState(0);
  const item = items[index];
  return (
    <div className="testimonial-carousel">
      <div className="quote-mark" aria-hidden="true">“</div>
      <blockquote>{item.quote}</blockquote>
      <div className="testimonial-meta">
        <div><strong>{item.author}</strong><span>{item.meta}</span></div>
        <div className="carousel-controls">
          <button aria-label="Previous testimonial" onClick={() => setIndex((index - 1 + items.length) % items.length)}>←</button>
          <span>{index + 1} / {items.length}</span>
          <button aria-label="Next testimonial" onClick={() => setIndex((index + 1) % items.length)}>→</button>
        </div>
      </div>
    </div>
  );
}

export function RetailMarquee() {
  return (
    <div className="marquee" aria-label="Available through trusted retailers">
      <div className="marquee-track">
        {["Amazon", "Walmart", "Patented in 39+ countries", "Lifetime product support", "Amazon", "Walmart", "Patented in 39+ countries", "Lifetime product support"].map((item, i) => <span key={`${item}-${i}`}>{item}</span>)}
      </div>
    </div>
  );
}
