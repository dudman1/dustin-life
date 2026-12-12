"use client";

import Link from "next/link";
import SiteChrome from "@/app/components/SiteChrome";
import AssessmentForm from "@/app/components/AssessmentForm";
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_TEL } from "@/lib/contact";
import styles from "./dustinlife-v2.module.css";

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}


function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.8 19.8 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.37 1.9.72 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0122 16.92z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export default function HomeClient() {
  return (
    <SiteChrome current="home">
      <main className={styles.main}>
        <div className={styles.wrap}>
          <section className={styles.hero}>
            <div className={styles.heroSplit}>
              <div className={styles.heroCopy}>
                <div className={styles.eyebrow}>
                  <ShieldIcon />
                  Licensed Nationwide
                </div>
                <h1 className={styles.display}>Let&apos;s Figure Out What You <em className={styles.heroAccent}>Actually</em> Need</h1>
                <p className={styles.lead}>
                  I&apos;m an independent life insurance agent, so I can shop options, explain the tradeoffs,
                  and help you choose a policy that makes sense without the pressure.
                </p>
                <p className={styles.support}>
                  If you want help covering burial expenses, protecting loved ones, or understanding how
                  Indexed Universal Life works, start with the path that matches your goal.
                </p>
                <div className={styles.heroActions}>
                  <a className={styles.primaryLink} href="#start-here">Choose My Path</a>
                  <a className={styles.outlineLink} href="#assessment">Get My Free Assessment</a>
                </div>
              </div>

              <aside className={styles.heroChecklistCard}>
                <div className={styles.heroChecklistHeader}>What you can expect.</div>
                <ul className={styles.heroChecklist}>
                  <li className={styles.heroChecklistItem}><CheckIcon />Independent agent, licensed nationwide</li>
                  <li className={styles.heroChecklistItem}><CheckIcon />Final Expense and IUL paths</li>
                  <li className={styles.heroChecklistItem}><CheckIcon />Human guidance, no pressure</li>
                  <li className={styles.heroChecklistItem}><CheckIcon />No obligation to buy</li>
                </ul>
              </aside>
            </div>
          </section>

          <section className={`${styles.section} ${styles.humanTrustStrip}`} aria-label="Why people trust working with Dustin">
            <div className={styles.humanTrustInner}>
              <p className={styles.humanTrustLead}>Real people. Honest process. No chatbots.</p>
              <div className={styles.humanTrustChips}>
                <div className={styles.humanTrustChip}>
                  <ShieldIcon />
                  <span>Licensed independent agent</span>
                </div>
                <div className={styles.humanTrustChip}>
                  <CheckIcon />
                  <span>Talk to a real person — no chatbots</span>
                </div>
                <a className={styles.humanTrustChip} href={`tel:${CONTACT_PHONE_TEL}`}>
                  <PhoneIcon />
                  <span>Call {CONTACT_PHONE_DISPLAY}</span>
                </a>
                <div className={styles.humanTrustChip}>
                  <PinIcon />
                  <span>Clear next steps, no pressure</span>
                </div>
              </div>
            </div>
          </section>

          <section className={styles.section} id="start-here">
            <div className={styles.sectionCard}>
              <div className={styles.sectionHead}>
                <div className={styles.eyebrow}>Start Here</div>
                <h2 className={styles.sectionTitle}>Choose the kind of help you want.</h2>
                <p className={styles.sectionIntro}>Two clear paths, one conversation, zero pressure.</p>
              </div>

              <div className={styles.pathGrid}>
                <article className={styles.pathCard}>
                  <h3 className={styles.cardTitle}>Cover Burial Expenses</h3>
                  <p className={styles.cardText}>Final expense coverage can help protect your family from funeral costs, final bills, and other end-of-life expenses.</p>
                  <ul className={styles.list}>
                    <li>Focused on burial and final expense needs</li>
                    <li>Simple, practical guidance</li>
                    <li>Built for families who want clarity fast</li>
                  </ul>
                  <div className={styles.pathActions}>
                    <Link className={styles.primaryLink} href="/final-expense">Explore Final Expense</Link>
                  </div>
                </article>

                <article className={styles.pathCard}>
                  <h3 className={styles.cardTitle}>Build Cash Value</h3>
                  <p className={styles.cardText}>Indexed Universal Life can offer permanent protection with cash value potential when it is designed the right way.</p>
                  <ul className={styles.list}>
                    <li>Understand how IUL really works</li>
                    <li>See where flexibility and cash value fit</li>
                    <li>Review whether it belongs in your plan</li>
                  </ul>
                  <div className={styles.pathActions}>
                    <Link className={styles.primaryLink} href="/indexed-universal-life">Explore Indexed Universal Life</Link>
                  </div>
                </article>
              </div>
            </div>
          </section>

          <section className={styles.section} id="how-it-works">
            <div className={styles.sectionCard}>
              <div className={styles.sectionHead}>
                <div className={styles.eyebrow}>How it works</div>
                <h2 className={styles.sectionTitle}>A calm process with a real expert guiding you.</h2>
                <p className={styles.sectionIntro}>
                  This is not an automated bind-online funnel. You choose a path, share a little context,
                  talk options through with Dustin, and decide when you are ready.
                </p>
              </div>

              <ol className={styles.processSteps}>
                <li className={styles.processStep}>
                  <span className={styles.processNum} aria-hidden="true">1</span>
                  <div>
                    <h3 className={styles.cardTitle}>Choose your path</h3>
                    <p className={styles.cardText}>Final Expense for burial and final bills, or Indexed Universal Life when permanent coverage and cash value are worth exploring.</p>
                  </div>
                </li>
                <li className={styles.processStep}>
                  <span className={styles.processNum} aria-hidden="true">2</span>
                  <div>
                    <h3 className={styles.cardTitle}>Share a bit about your situation</h3>
                    <p className={styles.cardText}>A short free assessment covers the basics so the conversation starts in the right place — not a hard sell.</p>
                  </div>
                </li>
                <li className={styles.processStep}>
                  <span className={styles.processNum} aria-hidden="true">3</span>
                  <div>
                    <h3 className={styles.cardTitle}>Talk through options with Dustin</h3>
                    <p className={styles.cardText}>Compare carriers and tradeoffs with a licensed independent agent who can explain what fits and what does not.</p>
                  </div>
                </li>
                <li className={styles.processStep}>
                  <span className={styles.processNum} aria-hidden="true">4</span>
                  <div>
                    <h3 className={styles.cardTitle}>Decide when you are ready</h3>
                    <p className={styles.cardText}>No pressure and no obligation. Move forward only if the coverage and the timing make sense for you.</p>
                  </div>
                </li>
              </ol>
            </div>
          </section>

          <section className={styles.section}>
            <div className={styles.profileCard}>
              <img className={styles.smallHeadshot} src="/headshot.jpg" alt="Dustin McCormick" />
              <div>
                <h3 className={styles.profileName}>Dustin McCormick</h3>
                <div className={styles.profileRole}>Licensed Life Insurance Agent</div>
                <p className={styles.cardText}>
                  I help families nationwide compare life insurance options with a straightforward process,
                  honest answers, and no captive carrier agenda.
                </p>
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionCard}>
              <div className={styles.sectionHead}>
                <div className={styles.eyebrow}>How I help</div>
                <h2 className={styles.sectionTitle}>Clear guidance, not a hard sell.</h2>
              </div>

              <div className={styles.infoGridCompact}>
                <article className={styles.infoCard}>
                  <h3 className={styles.cardTitle}>Compare options</h3>
                  <p className={styles.cardText}>I work independently, which means I can help you compare carriers instead of forcing one preset answer.</p>
                </article>
                <article className={styles.infoCard}>
                  <h3 className={styles.cardTitle}>Keep it simple</h3>
                  <p className={styles.cardText}>You get a straightforward explanation of what the policy does, what it costs, and what to watch for.</p>
                </article>
                <article className={styles.infoCard}>
                  <h3 className={styles.cardTitle}>Move at your pace</h3>
                  <p className={styles.cardText}>Ask questions, review options, and decide when you are ready. No pressure, no obligation.</p>
                </article>
              </div>
            </div>
          </section>

          <AssessmentForm />
        </div>
      </main>

    </SiteChrome>
  );
}

/*
---
*Last updated: 2026-04-14 19:00 ET | Updated by: Claude Code*
*/
