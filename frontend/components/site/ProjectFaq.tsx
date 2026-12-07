import Link from "next/link";
import { FAQ, INTRO, REPO_URL } from "@/lib/seo";

/** About-this-project + FAQ block. Mirrors the FAQPage JSON-LD on the home page. */
export function ProjectFaq() {
  return (
    <section className="h-faq" id="faq" aria-labelledby="faq-title">
      <div className="section-index"><span>FAQ</span><b>THE BOOKING SYSTEM</b><small>ABOUT THIS PROJECT</small></div>
      <div className="faq-grid">
        <div className="faq-copy">
          <h2 id="faq-title">A BARBERSHOP<br /><em>BOOKING WEBSITE.</em></h2>
          <p>{INTRO}</p>
          <div className="faq-links">
            <Link href="/booking">TRY THE BOOKING FLOW</Link>
            <a href={REPO_URL} target="_blank" rel="noopener noreferrer">SOURCE CODE ON GITHUB</a>
          </div>
        </div>
        <dl className="faq-list">
          {FAQ.map(([q, a]) => (
            <div key={q}>
              <dt><h3>{q}</h3></dt>
              <dd>{a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
