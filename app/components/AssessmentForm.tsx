"use client";

import type { FormEvent } from "react";
import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "@/app/dustinlife-v2.module.css";

const FIELD_KEYS = ["name", "email", "phone", "state"] as const;
type FieldKey = (typeof FIELD_KEYS)[number];

const FIELD_MESSAGES: Record<FieldKey, string> = {
  name: "Please enter your full name.",
  email: "Please enter your email address.",
  phone: "Please enter your phone number.",
  state: "Please select your state.",
};

const STATES = [
  "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "FL", "GA",
  "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD",
  "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ",
  "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC",
  "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY",
];

function assessmentFormName(pathname: string | null): string {
  const path = (pathname ?? "").replace(/\/+$/, "") || "/";
  if (path === "/" || path === "/index.html") {
    return "assessment_home";
  }
  if (path === "/indexed-universal-life" || path === "/indexed-universal-life.html") {
    return "assessment_iul";
  }
  return "assessment";
}

const GOOGLE_ADS_CONVERSION_SEND_TO = "AW-18661042184/k1x6CIiGtNYdEIjQo8JF";

type AdsTrackingWindow = Window & {
  gtag?: (...args: unknown[]) => void;
  dataLayer?: unknown[];
};

function fireGoogleAdsConversion() {
  try {
    const adsWindow = window as AdsTrackingWindow;
    if (typeof adsWindow.gtag === "function") {
      adsWindow.gtag("event", "conversion", { send_to: GOOGLE_ADS_CONVERSION_SEND_TO });
      return;
    }
    adsWindow.dataLayer = adsWindow.dataLayer || [];
    const dataLayer = adsWindow.dataLayer;
    const pushGtagArguments = function () {
      // eslint-disable-next-line prefer-rest-params -- gtag() pushes Arguments, not an array
      dataLayer.push(arguments);
    } as (command: string, eventName: string, params: { send_to: string }) => void;
    pushGtagArguments("event", "conversion", { send_to: GOOGLE_ADS_CONVERSION_SEND_TO });
  } catch {
    // Missing or blocked tag APIs must not break a successful submit.
  }
}

export default function AssessmentForm() {
  const pathname = usePathname();
  const submitLockRef = useRef(false);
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
  const [fieldError, setFieldError] = useState<Record<FieldKey, boolean>>({ name: false, email: false, phone: false, state: false });

  const clearFieldError = (key: FieldKey) => {
    setFieldError((p) => (p[key] ? { ...p, [key]: false } : p));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitLockRef.current || submitting || submitted) {
      return;
    }
    setError("");
    setCheckboxError({ sms: false, terms: false });

    // Same rule the server applies: each of the four fields must be non-empty after trimming.
    const missing: Record<FieldKey, boolean> = {
      name: !formState.name.trim(),
      email: !formState.email.trim(),
      phone: !formState.phone.trim(),
      state: !formState.state.trim(),
    };
    setFieldError(missing);
    const firstMissing = FIELD_KEYS.find((key) => missing[key]);

    let valid = true;
    if (!formState.smsConsent) { setCheckboxError((p) => ({ ...p, sms: true })); valid = false; }
    if (!formState.termsConsent) { setCheckboxError((p) => ({ ...p, terms: true })); valid = false; }
    if (firstMissing) {
      setError("Please fill in every field to continue.");
      document.getElementById(`form-${firstMissing}`)?.focus();
      return;
    }
    if (!valid) {
      setError("Please accept both consent checkboxes to continue.");
      return;
    }

    setSubmitting(true);
    submitLockRef.current = true;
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

      const dataLayerWindow = window as Window & { dataLayer?: Record<string, unknown>[] };
      dataLayerWindow.dataLayer = dataLayerWindow.dataLayer || [];
      dataLayerWindow.dataLayer.push({ event: "generate_lead", form: assessmentFormName(pathname) });
      fireGoogleAdsConversion();
      setSubmitted(true);
    } catch (err: unknown) {
      submitLockRef.current = false;
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className={styles.section} id="assessment">
      <div className={styles.formShell}>
        <div className={styles.formCard}>
          <h2 className={styles.sectionTitle}>Get your free assessment</h2>
          <p className={styles.sectionIntro}>Takes about a minute. No spam. No obligation.</p>

          {!submitted ? (
            <form onSubmit={handleSubmit} noValidate>
              <div className={styles.formGrid}>
                <div>
                  <label className={styles.label} htmlFor="form-name">Full Name</label>
                  <input id="form-name" name="name" className={styles.input} type="text" required autoComplete="name" aria-invalid={fieldError.name ? true : undefined} aria-describedby={fieldError.name ? "form-name-error" : undefined} value={formState.name} onChange={(e) => { setFormState({ ...formState, name: e.target.value }); clearFieldError("name"); }} placeholder="Full name" />
                  {fieldError.name ? <p className={styles.inputError} id="form-name-error" role="alert">{FIELD_MESSAGES.name}</p> : null}
                </div>
                <div>
                  <label className={styles.label} htmlFor="form-email">Email Address</label>
                  <input id="form-email" name="email" className={styles.input} type="email" required autoComplete="email" inputMode="email" aria-invalid={fieldError.email ? true : undefined} aria-describedby={fieldError.email ? "form-email-error" : undefined} value={formState.email} onChange={(e) => { setFormState({ ...formState, email: e.target.value }); clearFieldError("email"); }} placeholder="you@email.com" />
                  {fieldError.email ? <p className={styles.inputError} id="form-email-error" role="alert">{FIELD_MESSAGES.email}</p> : null}
                </div>
                <div>
                  <label className={styles.label} htmlFor="form-phone">Phone Number</label>
                  <input id="form-phone" name="phone" className={styles.input} type="tel" required autoComplete="tel" inputMode="tel" aria-invalid={fieldError.phone ? true : undefined} aria-describedby={fieldError.phone ? "form-phone-error" : undefined} value={formState.phone} onChange={(e) => { setFormState({ ...formState, phone: e.target.value }); clearFieldError("phone"); }} placeholder="(248) 555-0100" />
                  {fieldError.phone ? <p className={styles.inputError} id="form-phone-error" role="alert">{FIELD_MESSAGES.phone}</p> : null}
                </div>
                <div>
                  <label className={styles.label} htmlFor="form-state">State</label>
                  <select id="form-state" name="state" className={styles.select} required autoComplete="address-level1" aria-invalid={fieldError.state ? true : undefined} aria-describedby={fieldError.state ? "form-state-error" : undefined} value={formState.state} onChange={(e) => { setFormState({ ...formState, state: e.target.value }); clearFieldError("state"); }}>
                    <option value="" disabled>Select your state</option>
                    {STATES.map((state) => (
                      <option key={state} value={state}>{state}</option>
                    ))}
                  </select>
                  {fieldError.state ? <p className={styles.inputError} id="form-state-error" role="alert">{FIELD_MESSAGES.state}</p> : null}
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
            <p className={styles.success}>Thanks. Dustin will follow up within one business day, with no obligation.</p>
          )}
        </div>
      </div>
    </section>
  );
}
