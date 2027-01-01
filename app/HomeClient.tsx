"use client";

import Link from "next/link";
import SiteChrome from "@/app/components/SiteChrome";
import AssessmentForm from "@/app/components/AssessmentForm";
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_TEL } from "@/lib/contact";
import { LICENSED_STATE_COUNT, LICENSED_STATES_TEXT } from "@/lib/licensing";
import styles from "./dustinlife-v2.module.css";

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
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
                <div className={styles.heroTopMeta}>
                  <div className={styles.heroNameCard}>
                    <img className={styles.heroAvatar} src="/headshot.jpg" alt="Dustin McCormick" />
                    <div>
                      <div className={styles.heroAgentName}>Dustin McCormick</div>
                      <div className={styles.heroAgentRole}>Licensed Life Insurance Agent · Troy, MI</div>
                    </div>
                  </div>
                  <div className={styles.eyebrow}>
                    <ShieldIcon />
                    Licensed in {LICENSED_STATE_COUNT} States
                  </div>
                </div>
                <h1 className={styles.display}>Let&apos;s figure out what you <em className={styles.heroAccent}>actually</em> need</h1>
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
                <div className={styles.heroChecklistHeader}>What you can expect</div>
                <ul className={styles.heroChecklist}>
                  <li className={styles.heroChecklistItem}><CheckIcon />Independent agent, licensed in {LICENSED_STATE_COUNT} states</li>
                  <li className={styles.heroChecklistItem}><CheckIcon />Final Expense and IUL paths</li>
                  <li className={styles.heroChecklistItem}><CheckIcon />Human guidance, no pressure</li>
                  <li className={styles.heroChecklistItem}><CheckIcon />No obligation to buy</li>
                </ul>
              </aside>
            </div>
          </section>

          <section className={styles.section} id="start-here">
            <div className={styles.sectionCard}>
              <div className={styles.sectionHead}>
                <div className={styles.eyebrow}>Start Here</div>
                <h2 className={styles.sectionTitle}>Choose the kind of help you want</h2>
                <p className={styles.sectionIntro}>Two clear paths, one conversation, zero pressure.</p>
              </div>

              <div className={styles.pathGrid}>
                <article className={styles.pathCard}>
                  <h3 className={styles.cardTitle}>Cover burial expenses</h3>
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
                  <h3 className={styles.cardTitle}>Build cash value</h3>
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
                <h2 className={styles.sectionTitle}>A calm process with a real expert guiding you</h2>
                <p className={styles.sectionIntro}>
                  I help families in {LICENSED_STATES_TEXT} compare life insurance options with a straightforward process,
                  honest answers, and no captive carrier agenda.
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
                    <h3 className={styles.cardTitle}>Talk through options with Dustin</h3>
                    <p className={styles.cardText}>I work independently, which means I can help you compare carriers instead of forcing one preset answer. You get a straightforward explanation of what the policy does, what it costs, and what to watch for.</p>
                  </div>
                </li>
                <li className={styles.processStep}>
                  <span className={styles.processNum} aria-hidden="true">3</span>
                  <div>
                    <h3 className={styles.cardTitle}>Decide when you are ready</h3>
                    <p className={styles.cardText}>No pressure and no obligation. Move forward only if the coverage and the timing make sense for you.</p>
                  </div>
                </li>
              </ol>

              <div className={styles.processReassurance}>
                <span>Real people. Honest process. No chatbots.</span>
                <a className={styles.processCallLink} href={`tel:${CONTACT_PHONE_TEL}`}>
                  <PhoneIcon />
                  <span>Call {CONTACT_PHONE_DISPLAY}</span>
                </a>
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
