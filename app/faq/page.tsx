import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import SiteChrome from "@/app/components/SiteChrome";
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_TEL } from "@/lib/contact";
import styles from "../dustinlife-v2.module.css";

export const metadata = pageMetadata({
  title: "Life Insurance FAQ | Dustin McCormick",
  description:
    "Common questions about final expense and indexed universal life insurance answered by independent agent Dustin McCormick.",
  path: "/faq",
});

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "When should I choose Final Expense vs. Indexed Universal Life?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Final expense if you mainly want funeral costs and final bills covered. IUL if you also want cash value and can commit long term."
      }
    },
    {
      "@type": "Question",
      "name": "Do I need a medical exam?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Not always. Some options only ask health questions. Others may need labs or records."
      }
    },
    {
      "@type": "Question",
      "name": "How fast can coverage start?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Timing depends on the carrier and underwriting. Some applications are approved and issued the same day."
      }
    },
    {
      "@type": "Question",
      "name": "How does the free assessment work?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Share your contact details and state. I'll review them and follow up with options that may fit. It is not an approval."
      }
    },
    {
      "@type": "Question",
      "name": "Are quotes free, and what happens after I submit a form?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, quotes are free with no obligation. I'll follow up within one business day."
      }
    },
    {
      "@type": "Question",
      "name": "Is my information sold to marketers?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. It is used to respond to your inquiry and is not sold for third-party marketing lists. See the Privacy Policy for details."
      }
    },
    {
      "@type": "Question",
      "name": "What is final expense insurance?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A smaller permanent life policy meant to help pay for a funeral, medical bills, and other final costs."
      }
    },
    {
      "@type": "Question",
      "name": "What is indexed universal life (IUL)?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Permanent life insurance with cash value tied to a market index, subject to caps, floors, and policy charges. It is not a stock market investment, and illustrations are not guarantees."
      }
    },
    {
      "@type": "Question",
      "name": "How do I get started?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": `Fill out the free assessment on the homepage or call ${CONTACT_PHONE_DISPLAY}.`
      }
    }
  ]
};

const FAQ_GROUPS: { title: string; items: { q: string; a: string }[] }[] = [
  {
    title: "Choosing Coverage",
    items: [
      {
        q: "When should I choose Final Expense vs. Indexed Universal Life?",
        a: "Final expense if you mainly want funeral costs and final bills covered. IUL if you also want cash value and can commit long term.",
      },
      {
        q: "What is final expense insurance?",
        a: "A smaller permanent life policy meant to help pay for a funeral, medical bills, and other final costs.",
      },
      {
        q: "What is indexed universal life (IUL)?",
        a: "Permanent life insurance with cash value tied to a market index, subject to caps, floors, and policy charges. It is not a stock market investment, and illustrations are not guarantees.",
      },
    ],
  },
  {
    title: "Qualifying & Approval",
    items: [
      {
        q: "Do I need a medical exam?",
        a: "Not always. Some options only ask health questions. Others may need labs or records.",
      },
      {
        q: "How fast can coverage start?",
        a: "Timing depends on the carrier and underwriting. Some applications are approved and issued the same day.",
      },
    ],
  },
  {
    title: "Working With Dustin & Privacy",
    items: [
      {
        q: "How does the free assessment work?",
        a: "Share your contact details and state. I'll review them and follow up with options that may fit. It is not an approval.",
      },
      {
        q: "Are quotes free, and what happens after I submit a form?",
        a: "Yes, quotes are free with no obligation. I'll follow up within one business day.",
      },
      {
        q: "Is my information sold to marketers?",
        a: "No. It is used to respond to your inquiry and is not sold for third-party marketing lists. See the Privacy Policy for details.",
      },
      {
        q: "How do I get started?",
        a: `Fill out the free assessment on the homepage or call ${CONTACT_PHONE_DISPLAY}.`,
      },
    ],
  },
];

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

export default function FAQPage() {
  return (
    <SiteChrome current="faq">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <main className={styles.main}>
        <div className={styles.wrap}>
          <div className={styles.faqColumn}>
            <section className={styles.hero}>
              <div className={styles.heroCopy}>
                <div className={styles.eyebrow}>
                  <ShieldIcon />
                  Frequently Asked Questions
                </div>
                <h1 className={styles.display}>Straight answers to common questions</h1>
                <p className={styles.lead}>
                  If you&apos;re comparing life insurance options, these are a few of the questions that usually come up first.
                </p>
                <p className={styles.support}>
                  If you want a recommendation based on your situation, the fastest move is still to reach out for an assessment.
                </p>
              </div>
            </section>

            <section className={styles.section}>
              <div className={styles.faqGroups}>
                {FAQ_GROUPS.map((group) => (
                  <div className={styles.faqGroup} key={group.title}>
                    <h2 className={styles.faqGroupTitle}>{group.title}</h2>
                    <div className={styles.faqAccordionList}>
                      {group.items.map((item) => (
                        <details className={styles.faqDetails} key={item.q}>
                          <summary className={styles.faqSummary}>
                            <span>{item.q}</span>
                            <ChevronIcon />
                          </summary>
                          <p className={styles.faqAnswer}>{item.a}</p>
                        </details>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className={styles.section}>
              <div className={styles.faqClosingCard}>
                <h2 className={styles.cardTitle}>Still have a question?</h2>
                <p className={styles.cardText}>
                  Use the free assessment on the homepage, or call directly to talk through your options with no obligation.
                </p>
                <div className={styles.heroActions}>
                  <Link className={styles.primaryLink} href="/#assessment">Get My Free Assessment</Link>
                  <a className={styles.outlineLink} href={`tel:${CONTACT_PHONE_TEL}`}>Call {CONTACT_PHONE_DISPLAY}</a>
                  <Link className={styles.outlineLink} href="/articles">Read Final Expense Articles</Link>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </SiteChrome>
  );
}
