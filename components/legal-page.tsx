import { PageShell } from "@/components/site";

export type LegalSection = { title: string; paragraphs: string[]; list?: string[] };

export function LegalPage({ title, intro, sections }: { title: string; intro: string[]; sections: LegalSection[] }) {
  return (
    <PageShell>
      <section className="legal-hero">
        <div><p className="eyebrow">DeeToolMan customer care</p><h1>{title}</h1></div>
        <div><p className="legal-updated">Last updated June 6, 2019</p><p>{intro[0]}</p></div>
      </section>
      <section className="legal-layout chapter">
        <aside><p>Clear terms.<br />Plain language.<br />Always available.</p><a className="text-link" href="/contactus/">Ask us a question <span aria-hidden="true">↗</span></a></aside>
        <article className="legal-copy">
          {intro.slice(1).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.list && <ul>{section.list.map((item) => <li key={item}>{item}</li>)}</ul>}
            </section>
          ))}
        </article>
      </section>
    </PageShell>
  );
}
