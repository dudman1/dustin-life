import type { ReactNode } from "react";
import Link from "next/link";
import SiteChrome from "@/app/components/SiteChrome";
import type { ArticleMeta } from "@/lib/articles";
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_TEL } from "@/lib/contact";
import styles from "@/app/dustinlife-v2.module.css";

export type ArticleSource = { label: string; href: string };

export default function ArticleLayout({
  article,
  sources,
  children,
}: {
  article: ArticleMeta;
  sources: ArticleSource[];
  children: ReactNode;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    dateModified: article.updated,
    mainEntityOfPage: `https://dustinlife.com${article.path}`,
    author: { "@type": "Person", name: "Dustin McCormick", url: "https://dustinlife.com/" },
  };

  return (
    <SiteChrome stickyCtaHref="/final-expense#get-quote" stickyCtaLabel="Get My Free Quote">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <main className={styles.main}>
        <div className={styles.wrap}>
          <article className={styles.legalArticle}>
            <p>
              <Link href="/articles">All articles</Link>
            </p>
            <h1>{article.title}</h1>
            <p>
              By Dustin McCormick. Last updated <time dateTime={article.updated}>{article.updatedDisplay}</time>.
            </p>

            {children}

            <h2>Sources</h2>
            <ul>
              {sources.map((source) => (
                <li key={source.href}>
                  <a href={source.href} target="_blank" rel="noopener noreferrer">
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
            <p>Sources were read on {article.updatedDisplay}.</p>
            <p>
              This article is general education, not legal, tax, or financial advice. Policy terms and state rules
              vary, and the policy itself always controls. Read more on the <Link href="/disclosures">Disclosures</Link>{" "}
              page.
            </p>
          </article>

          <div className={styles.faqColumn}>
            <div className={styles.faqClosingCard}>
              <h2 className={styles.cardTitle}>Want to talk it through?</h2>
              <p className={styles.cardText}>
                You can ask me anything, and there is no obligation. Which policies are available, and
                whether I can help you with one, depends on the state you live in.
              </p>
              <div className={styles.heroActions}>
                <Link className={styles.primaryLink} href="/final-expense">
                  See Final Expense Coverage
                </Link>
                <a className={styles.outlineLink} href={`tel:${CONTACT_PHONE_TEL}`}>
                  Call {CONTACT_PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
    </SiteChrome>
  );
}
