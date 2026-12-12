"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import Link from "next/link";
import styles from "@/app/dustinlife-v2.module.css";

const STATES = [
  "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "FL", "GA",
  "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD",
  "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ",
  "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC",
  "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY",
];

export default function AssessmentForm() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    state: "",
    smsConsent: false,
    termsConsent: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [checkboxError, setCheckboxError] = useState({ sms: false, terms: false });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setCheckboxError({ sms: false, terms: false });

    let valid = true;
    if (!formState.smsConsent) { setCheckboxError((p) => ({ ...p, sms: true })); valid = false; }
    if (!formState.termsConsent) { setCheckboxError((p) => ({ ...p, terms: true })); valid = false; }
    if (!valid) {
      setError("Please accept both consent checkboxes to continue.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      setSubmitted(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className={styles.section} id="assessment">
      <div className={styles.formShell}>
        <div className={styles.formCard}>
          <h2 className={styles.sectionTitle}>Get Your Free Assessment</h2>
          <p className={styles.sectionIntro}>Takes about a minute. No spam. No obligation.</p>

          {!submitted ? (
            <form onSubmit={handleSubmit} noValidate>
              <div className={styles.formGrid}>
                <div>
                  <label className={styles.label} htmlFor="form-name">Full Name</label>
                  <input id="form-name" name="name" className={styles.input} type="text" required autoComplete="name" value={formState.name} onChange={(e) => setFormState({ ...formState, name: e.target.value })} placeholder="Full name" />
                </div>
                <div>
                  <label className={styles.label} htmlFor="form-email">Email Address</label>
                  <input id="form-email" name="email" className={styles.input} type="email" required autoComplete="email" inputMode="email" value={formState.email} onChange={(e) => setFormState({ ...formState, email: e.target.value })} placeholder="you@email.com" />
                </div>
                <div>
                  <label className={styles.label} htmlFor="form-phone">Phone Number</label>
                  <input id="form-phone" name="phone" className={styles.input} type="tel" required autoComplete="tel" inputMode="tel" value={formState.phone} onChange={(e) => setFormState({ ...formState, phone: e.target.value })} placeholder="(248) 555-0100" />
                </div>
                <div>
                  <label className={styles.label} htmlFor="form-state">State</label>
                  <select id="form-state" name="state" className={styles.select} required autoComplete="address-level1" value={formState.state} onChange={(e) => setFormState({ ...formState, state: e.target.value })}>
                    <option value="" disabled>Select your state</option>
                    {STATES.map((state) => (
                      <option key={state} value={state}>{state}</option>
                    ))}
                  </select>
                </div>
              </div>

              <label className={styles.checkboxRow}>
                <input id="form-sms-consent" name="smsConsent" className={styles.checkbox} type="checkbox" required checked={formState.smsConsent} onChange={(e) => { setFormState({ ...formState, smsConsent: e.target.checked }); if (e.target.checked) setCheckboxError((p) => ({ ...p, sms: false })); }} />
                <span className={styles.smallNote}>I agree to receive text messages from Dustin McCormick at the phone number provided, including insurance quotes, appointment reminders, and follow-up communications related to my inquiry. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for assistance at any time. Consent is not a condition of purchase.</span>
              </label>
              {checkboxError.sms ? <p className={styles.fieldError} role="alert">You must accept SMS consent to continue.</p> : null}

              <label className={styles.checkboxRow}>
                <input id="form-terms-consent" name="termsConsent" className={styles.checkbox} type="checkbox" required checked={formState.termsConsent} onChange={(e) => { setFormState({ ...formState, termsConsent: e.target.checked }); if (e.target.checked) setCheckboxError((p) => ({ ...p, terms: false })); }} />
                <span className={styles.smallNote}>I have reviewed and accept Dustin McCormick&apos;s <Link href="/privacy">Privacy Policy</Link> and <Link href="/terms">Terms and Conditions</Link>.</span>
              </label>
              {checkboxError.terms ? <p className={styles.fieldError} role="alert">You must accept the terms to continue.</p> : null}

              {error ? <p className={styles.error}>{error}</p> : null}

              <div className={styles.formButtonRow}>
                <button className={styles.primaryLink} type="submit" disabled={submitting}>
                  {submitting ? "Submitting..." : "Get My Free Assessment"}
                </button>
              </div>

              <p className={styles.formDisclosure}>By submitting this form, you are requesting a quote from Dustin McCormick, a licensed independent insurance agent. Your information will be used solely to provide you with insurance options and will not be sold or shared for marketing purposes.</p>
            </form>
          ) : (
            <p className={styles.success}>Thanks — Dustin will follow up within one business day. No obligation.</p>
          )}
        </div>
      </div>
    </section>
  );
}
