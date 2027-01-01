"use client";

import SiteChrome from "@/app/components/SiteChrome";
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_TEL } from "@/lib/contact";
import { LICENSED_STATES_TEXT } from "@/lib/licensing";
import { type MouseEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";

type FormDataState = {
  dob: string;
  state: string;
  firstName: string;
  lastName: string;
  phone: string;
};

type FieldErrorKey = "name" | "state" | "dob" | "phone" | "consent";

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

const TOTAL_STEPS = 4;
const MONTHS = [
  ["01", "January"],
  ["02", "February"],
  ["03", "March"],
  ["04", "April"],
  ["05", "May"],
  ["06", "June"],
  ["07", "July"],
  ["08", "August"],
  ["09", "September"],
  ["10", "October"],
  ["11", "November"],
  ["12", "December"],
] as const;
const DAYS = Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(2, "0"));
const YEARS = Array.from({ length: 2008 - 1940 + 1 }, (_, i) => String(1940 + i));
const STATES = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "Delaware", "Florida", "Georgia",
  "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland",
  "Massachusetts", "Michigan", "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", "New Jersey",
  "New Mexico", "New York", "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina",
  "South Dakota", "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington", "West Virginia", "Wisconsin", "Wyoming",
];

export default function FinalExpenseClient() {
  const activeStepRef = useRef<HTMLDivElement | null>(null);
  const formWrapRef = useRef<HTMLDivElement | null>(null);
  const shouldScrollStepRef = useRef(false);
  const formStartedRef = useRef(false);
  const submitLockRef = useRef(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [heroImageFailed, setHeroImageFailed] = useState(false);
  const [agentAvatarFailed, setAgentAvatarFailed] = useState(false);
  const [agentPhotoFailed, setAgentPhotoFailed] = useState(false);
  const [dobMonth, setDobMonth] = useState("");
  const [dobDay, setDobDay] = useState("");
  const [dobYear, setDobYear] = useState("");
  const [tcpaConsent, setTcpaConsent] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<FieldErrorKey, string>>>({});
  const [formData, setFormData] = useState<FormDataState>({
    dob: "",
    state: "",
    firstName: "",
    lastName: "",
    phone: "",
  });

  const progressPercent = useMemo(
    () => Math.round((currentStep / TOTAL_STEPS) * 100),
    [currentStep],
  );

  const getStickyStepOffset = () => {
    // SiteChrome sticky header (module class hashed; element tag is stable)
    const header = document.querySelector("header");
    const headerHeight = header instanceof HTMLElement ? header.getBoundingClientRect().height : 0;
    return headerHeight + 24;
  };

  const scrollToQuote = useCallback((behavior: ScrollBehavior = "smooth") => {
    const formWrap = formWrapRef.current;
    if (!formWrap) {
      return;
    }

    const formTop = formWrap.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: Math.max(formTop - getStickyStepOffset(), 0),
      behavior,
    });
  }, []);

  const syncQuoteHashPosition = useCallback((behavior: ScrollBehavior = "auto") => {
    if (window.location.hash !== "#get-quote") {
      return;
    }

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        scrollToQuote(behavior);
      });
    });

    window.setTimeout(() => {
      scrollToQuote(behavior);
    }, 250);

    window.setTimeout(() => {
      scrollToQuote(behavior);
    }, 900);
  }, [scrollToQuote]);

  const handleQuoteLinkClick = useCallback((event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    window.history.pushState(null, "", "#get-quote");
    scrollToQuote("smooth");
  }, [scrollToQuote]);

  useEffect(() => {
    if (!shouldScrollStepRef.current) {
      return;
    }

    const frame = requestAnimationFrame(() => {
      const activeStep = activeStepRef.current;
      if (!activeStep) {
        shouldScrollStepRef.current = false;
        return;
      }

      const stepTop = activeStep.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: Math.max(stepTop - getStickyStepOffset(), 0),
        behavior: "smooth",
      });
      shouldScrollStepRef.current = false;
    });

    return () => cancelAnimationFrame(frame);
  }, [currentStep]);

  useEffect(() => {
    const handleHashSync = () => {
      syncQuoteHashPosition("auto");
    };

    handleHashSync();
    window.addEventListener("hashchange", handleHashSync);
    window.addEventListener("load", handleHashSync);
    window.addEventListener("pageshow", handleHashSync);

    return () => {
      window.removeEventListener("hashchange", handleHashSync);
      window.removeEventListener("load", handleHashSync);
      window.removeEventListener("pageshow", handleHashSync);
    };
  }, [syncQuoteHashPosition]);

  const buildDobFromParts = (year: string, month: string, day: string) => {
    if (!year || !month || !day) {
      return "";
    }

    const candidate = `${year}-${month}-${day}`;
    const date = new Date(`${candidate}T00:00:00Z`);

    if (Number.isNaN(date.getTime())) {
      return "";
    }

    const validYear = String(date.getUTCFullYear()) === year;
    const validMonth = String(date.getUTCMonth() + 1).padStart(2, "0") === month;
    const validDay = String(date.getUTCDate()).padStart(2, "0") === day;

    return validYear && validMonth && validDay ? candidate : "";
  };

  const clearFieldError = (key: FieldErrorKey) => {
    setFieldErrors((prev) => {
      if (!prev[key]) {
        return prev;
      }

      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  // Shows the message under the field and moves focus to it. The first-name field is
  // left alone until the visitor has touched it, so its form-start tracking still
  // fires only on a real tap, exactly as before.
  const showFieldError = (key: FieldErrorKey, message: string, focusId: string) => {
    setFieldErrors((prev) => ({ ...prev, [key]: message }));

    if (focusId === "fe-first-name" && !formStartedRef.current) {
      return;
    }

    const target = document.getElementById(focusId);
    if (target instanceof HTMLElement) {
      target.focus();
    }
  };

  const nextStep = (step: number) => {
    if (step === 1) {
      if (!formData.firstName.trim() || !formData.lastName.trim()) {
        showFieldError(
          "name",
          "Please enter your full name.",
          !formData.firstName.trim() ? "fe-first-name" : "fe-last-name",
        );
        return;
      }
    }

    if (step === 2 && !formData.state) {
      showFieldError("state", "Please select your state.", "fe-state");
      return;
    }

    if (step === 3) {
      const dob = buildDobFromParts(dobYear, dobMonth, dobDay);

      if (!dob) {
        const focusId = !dobMonth
          ? "fe-dob-month"
          : !dobDay
            ? "fe-dob-day"
            : !dobYear
              ? "fe-dob-year"
              : "fe-dob-day";
        showFieldError("dob", "Please select a valid full date of birth.", focusId);
        return;
      }

      setFormData((prev) => ({ ...prev, dob }));
    }

    setFieldErrors({});
    shouldScrollStepRef.current = true;
    setCurrentStep(step + 1);
  };

  const prevStep = (step: number) => {
    shouldScrollStepRef.current = true;
    setCurrentStep(step - 1);
  };

  const submitForm = async () => {
    if (submitLockRef.current || submitting || submitted) {
      return;
    }

    if (!formData.phone.trim()) {
      showFieldError("phone", "Please enter your phone number.", "fe-phone");
      return;
    }

    if (!tcpaConsent) {
      showFieldError("consent", "Please review and accept the consent statement.", "fe-consent");
      return;
    }

    setFieldErrors({});

    setSubmitError("");
    setSubmitting(true);
    submitLockRef.current = true;

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          dob: formData.dob,
          gender: "",
          coverageAmount: "",
          state: formData.state,
          phone: formData.phone,
          tcpaConsent,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(
          typeof data?.error === "string" ? data.error : "Something went wrong. Please try again.",
        );
      }

      const fbq = (window as Window & {
        fbq?: (...args: unknown[]) => void;
      }).fbq;
      fbq?.("track", "Lead", {
        content_name: "Final Expense Quote Request",
        content_category: "final_expense",
      }, { eventID: data.eventId as string });
      const dataLayerWindow = window as Window & { dataLayer?: Record<string, unknown>[] };
      dataLayerWindow.dataLayer = dataLayerWindow.dataLayer || [];
      dataLayerWindow.dataLayer.push({ event: "generate_lead", form: "final_expense" });
      fireGoogleAdsConversion();
      setSubmitted(true);
    } catch (error: unknown) {
      submitLockRef.current = false;
      setSubmitError(
        error instanceof Error ? error.message : "Something went wrong. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SiteChrome current="final-expense" stickyCtaHref="#get-quote" stickyCtaLabel="Get My Free Quote">
      <div className="fe-page">
        <div className="hero">
          <div className="hero-inner">
            <div className="hero-content">
              <div className="hero-badge">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                Final Expense Coverage
              </div>
              <h1>Help protect your family from an <em>unexpected bill</em></h1>
              <p className="hero-sub">Final expense insurance helps cover funeral costs, medical bills, and other end-of-life expenses, so your loved ones don&apos;t have to worry about money during one of the hardest moments of their lives.</p>
              <div className="hero-actions">
                <a href="#get-quote" className="btn-primary" onClick={handleQuoteLinkClick}>Get My Free Quote</a>
              </div>
            </div>

            <div className="hero-image-wrap">
              {!heroImageFailed ? (
                <img
                  src="/final-expense-hero.jpg"
                  alt="Smiling older couple walking hand-in-hand on a sunny beach with two young grandchildren"
                  className="hero-img"
                  onError={() => setHeroImageFailed(true)}
                />
              ) : null}
              <div className="hero-img-placeholder" style={{ display: heroImageFailed ? "flex" : "none" }}>
                <svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                <span>Agent photo</span>
              </div>
              <div className="agent-card">
                {!agentAvatarFailed ? (
                  <img src="/headshot.jpg" alt="Dustin McCormick" className="agent-avatar" onError={() => setAgentAvatarFailed(true)} />
                ) : null}
                <div>
                  <div className="agent-card-name">Dustin McCormick</div>
                  <div className="agent-card-title">Licensed Independent Agent</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="carriers">
          <div className="carriers-inner">
            <div className="carrier-points">
              <span className="carrier-point"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>Guided underwriting, case by case</span>
              <span className="carrier-point"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>No medical exam</span>
              <span className="carrier-point"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>Timelines vary by carrier</span>
            </div>
          </div>
        </div>

        <section className="form-section">
          <div ref={formWrapRef} className="form-wrap" id="get-quote">
            {!submitted ? (
              <>
                <div className="form-progress">
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
                  </div>
                  <span className="progress-label">Step {currentStep} of {TOTAL_STEPS}</span>
                </div>

                <div className="form-steps">
                  <div ref={currentStep === 1 ? activeStepRef : undefined} className={`form-step${currentStep === 1 ? " active" : ""}`} data-step="1">
                    <p className="step-question">What&apos;s your name?</p>
                    <p className="step-why">So Dustin knows who he&apos;s helping. That&apos;s it.</p>
                    <div className="input-row">
                      <div className="field">
                      <label className="field-label" htmlFor="fe-first-name">First name</label>
                      <input
                        id="fe-first-name"
                        type="text"
                        className="step-input"
                        placeholder="First name"
                        autoComplete="given-name"
                        aria-invalid={fieldErrors.name && !formData.firstName.trim() ? true : undefined}
                        aria-describedby={fieldErrors.name ? "fe-name-error" : undefined}
                        value={formData.firstName}
                        onFocus={() => {
                          if (!formStartedRef.current) {
                            formStartedRef.current = true;
                            const fbq = (window as Window & { fbq?: (...args: unknown[]) => void }).fbq;
                            fbq?.("track", "InitiateCheckout", {
                              content_name: "Final Expense Quote Request",
                              content_category: "final_expense",
                            });
                          }
                        }}
                        onChange={(e) => {
                          clearFieldError("name");
                          setFormData((prev) => ({ ...prev, firstName: e.target.value }));
                        }}
                      />
                      </div>
                      <div className="field">
                      <label className="field-label" htmlFor="fe-last-name">Last name</label>
                      <input
                        id="fe-last-name"
                        type="text"
                        className="step-input"
                        placeholder="Last name"
                        autoComplete="family-name"
                        aria-invalid={fieldErrors.name && !formData.lastName.trim() ? true : undefined}
                        aria-describedby={fieldErrors.name ? "fe-name-error" : undefined}
                        value={formData.lastName}
                        onChange={(e) => {
                          clearFieldError("name");
                          setFormData((prev) => ({ ...prev, lastName: e.target.value }));
                        }}
                      />
                      </div>
                    </div>
                    {fieldErrors.name ? <p className="field-error" id="fe-name-error" role="alert">{fieldErrors.name}</p> : null}
                    <button className="step-btn" onClick={() => nextStep(1)}>Next →</button>
                  </div>

                  <div ref={currentStep === 2 ? activeStepRef : undefined} className={`form-step${currentStep === 2 ? " active" : ""}`} data-step="2">
                    <p className="step-question">What state do you live in?</p>
                    <p className="step-why">Coverage availability and pricing vary by state. We&apos;re licensed in {LICENSED_STATES_TEXT}.</p>
                    <label className="field-label" htmlFor="fe-state">State</label>
                    <select
                      id="fe-state"
                      className="step-select"
                      aria-invalid={fieldErrors.state ? true : undefined}
                      aria-describedby={fieldErrors.state ? "fe-state-error" : undefined}
                      value={formData.state}
                      onChange={(e) => {
                        clearFieldError("state");
                        setFormData((prev) => ({ ...prev, state: e.target.value }));
                      }}
                    >
                      <option value="" disabled>Select your state</option>
                      {STATES.map((state) => (
                        <option key={state} value={state}>{state}</option>
                      ))}
                    </select>
                    {fieldErrors.state ? <p className="field-error" id="fe-state-error" role="alert">{fieldErrors.state}</p> : null}
                    <button className="step-btn" onClick={() => nextStep(2)}>Next →</button>
                    <button className="step-back" onClick={() => prevStep(2)}>← Back</button>
                  </div>

                  <div ref={currentStep === 3 ? activeStepRef : undefined} className={`form-step${currentStep === 3 ? " active" : ""}`} data-step="3">
                    <p className="step-question">When were you born?</p>
                    <p className="step-why">Your age helps me find the right final expense options and accurate pricing for you.</p>
                    <div className="dob-row">
                      <div className="field">
                      <label className="field-label" htmlFor="fe-dob-month">Month</label>
                      <select
                        id="fe-dob-month"
                        className="step-select dob-select dob-select-month"
                        autoComplete="bday-month"
                        aria-invalid={fieldErrors.dob && !dobMonth ? true : undefined}
                        aria-describedby={fieldErrors.dob ? "fe-dob-error" : undefined}
                        value={dobMonth}
                        onChange={(e) => {
                          clearFieldError("dob");
                          setDobMonth(e.target.value);
                        }}
                      >
                        <option value="" disabled>Month</option>
                        {MONTHS.map(([value, label]) => (
                          <option key={value} value={value}>{value} · {label}</option>
                        ))}
                      </select>
                      </div>
                      <div className="field">
                      <label className="field-label" htmlFor="fe-dob-day">Day</label>
                      <select
                        id="fe-dob-day"
                        className="step-select dob-select dob-select-day"
                        autoComplete="bday-day"
                        aria-invalid={fieldErrors.dob && (!dobDay || (dobMonth && dobYear)) ? true : undefined}
                        aria-describedby={fieldErrors.dob ? "fe-dob-error" : undefined}
                        value={dobDay}
                        onChange={(e) => {
                          clearFieldError("dob");
                          setDobDay(e.target.value);
                        }}
                      >
                        <option value="" disabled>Day</option>
                        {DAYS.map((day) => (
                          <option key={day} value={day}>{day}</option>
                        ))}
                      </select>
                      </div>
                      <div className="field">
                      <label className="field-label" htmlFor="fe-dob-year">Year</label>
                      <select
                        id="fe-dob-year"
                        className="step-select dob-select dob-select-year"
                        autoComplete="bday-year"
                        aria-invalid={fieldErrors.dob && !dobYear ? true : undefined}
                        aria-describedby={fieldErrors.dob ? "fe-dob-error" : undefined}
                        value={dobYear}
                        onChange={(e) => {
                          clearFieldError("dob");
                          setDobYear(e.target.value);
                        }}
                      >
                        <option value="" disabled>Year</option>
                        {YEARS.map((year) => (
                          <option key={year} value={year}>{year}</option>
                        ))}
                      </select>
                      </div>
                    </div>
                    {fieldErrors.dob ? <p className="field-error" id="fe-dob-error" role="alert">{fieldErrors.dob}</p> : null}
                    <button className="step-btn" onClick={() => nextStep(3)}>Next →</button>
                    <button className="step-back" onClick={() => prevStep(3)}>← Back</button>
                  </div>

                  <div ref={currentStep === 4 ? activeStepRef : undefined} className={`form-step${currentStep === 4 ? " active" : ""}`} data-step="4">
                    <p className="step-question">What&apos;s the best number to reach you?</p>
                    <p className="step-why">Dustin will call you personally, usually within one business day.</p>
                    <label className="field-label" htmlFor="fe-phone">Phone number</label>
                    <input
                      id="fe-phone"
                      type="tel"
                      className="step-input"
                      placeholder="(248) 555-0100"
                      autoComplete="tel"
                      aria-invalid={fieldErrors.phone ? true : undefined}
                      aria-describedby={fieldErrors.phone ? "fe-phone-error" : undefined}
                      value={formData.phone}
                      onChange={(e) => {
                        clearFieldError("phone");
                        setFormData((prev) => ({ ...prev, phone: e.target.value }));
                      }}
                    />
                    {fieldErrors.phone ? <p className="field-error" id="fe-phone-error" role="alert">{fieldErrors.phone}</p> : null}
                    <label className="step-consent">
                      <input
                        id="fe-consent"
                        type="checkbox"
                        checked={tcpaConsent}
                        aria-invalid={fieldErrors.consent ? true : undefined}
                        aria-describedby={fieldErrors.consent ? "fe-consent-error" : undefined}
                        onChange={(e) => {
                          clearFieldError("consent");
                          setTcpaConsent(e.target.checked);
                        }}
                        required
                      />
                      <span>I agree to receive calls and texts from Dustin McCormick at the number provided regarding insurance quotes and related information. Message and data rates may apply. Reply STOP to opt out at any time. Consent is not a condition of purchase. View our <a href="/privacy">Privacy Policy</a>.</span>
                    </label>
                    {fieldErrors.consent ? <p className="field-error" id="fe-consent-error" role="alert">{fieldErrors.consent}</p> : null}
                    {submitError ? <p className="submit-error">{submitError}</p> : null}
                    <button className="step-btn" onClick={submitForm} disabled={submitting}>{submitting ? "Submitting..." : "Get My Free Quote →"}</button>
                    <button className="step-back" onClick={() => prevStep(4)}>← Back</button>
                  </div>
                </div>
              </>
            ) : (
              <div className="form-confirm" style={{ display: "block" }}>
                <div className="confirm-icon">
                  <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg>
                </div>
                <h2 className="confirm-title">You&apos;re all set!</h2>
                <p className="confirm-sub">Dustin will personally reach out within one business day to walk you through your options. No pressure, no obligation.</p>
                <p style={{ fontSize: "13px", color: "var(--text-3)", marginBottom: "12px" }}>Want to talk sooner? Call directly:</p>
                <a href={`tel:${CONTACT_PHONE_TEL}`} className="confirm-phone">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 11 19.79 19.79 0 01.21 2.36 2 2 0 012.22.18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.37a16 16 0 006.72 6.72l1.56-1.56a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" /></svg>
                  {CONTACT_PHONE_DISPLAY}
                </a>
              </div>
            )}
          </div>
        </section>

        <section className="problem">
          <div className="problem-inner">
            <span className="section-label">The Reality</span>
            <h2 className="section-title">The average funeral costs far more than most families expect</h2>
            <div className="stat-row">
              <div className="stat-box">
                <div className="amount">$255</div>
                <div className="label">Social Security<br />Death Benefit</div>
              </div>
              <div className="stat-vs">vs.</div>
              <div className="stat-box highlight">
                <div className="amount">$9,995+</div>
                <div className="label">Median Funeral<br />Cost (2025)</div>
              </div>
            </div>
            <p className="problem-text">That gap, thousands of dollars, often falls on grieving families without warning. Final expense coverage is designed to help close it, so the people you love aren&apos;t left with a bill they never planned for.</p>
          </div>
        </section>

        <section className="explainer" id="what-is">
          <div className="section-inner">
            <span className="section-label">Understanding Coverage</span>
            <h2 className="section-title">Everything you need to know</h2>
            <div className="explainer-grid">
              <div className="explainer-card">
                <div className="explainer-num">1</div>
                <h3>What is final expense insurance?</h3>
                <p>Final expense insurance is a whole life policy designed to help cover funeral costs, outstanding medical bills, and other end-of-life expenses. Coverage amounts typically range from $5,000 to $100,000 depending on age and carrier.</p>
              </div>
              <div className="explainer-card">
                <div className="explainer-num">2</div>
                <h3>How does it work?</h3>
                <p>You pay a monthly premium and your beneficiary receives a lump-sum death benefit when you pass. Death benefits are generally paid income-tax-free to beneficiaries; consult a tax professional. They can use it for funeral costs, debts, or anything else with no restrictions.</p>
              </div>
              <div className="explainer-card">
                <div className="explainer-num">3</div>
                <h3>How much do I need?</h3>
                <p>Most families choose $10,000 to $15,000 to cover a basic funeral and final expenses. Many whole life final expense policies have level premiums; terms vary by policy.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="how" id="how-it-works">
          <div className="section-inner">
            <span className="section-label">Simple Process</span>
            <h2 className="section-title">Getting covered is easier than you think</h2>
            <div className="how-steps">
              <div className="how-step">
                <div className="how-step-num">1</div>
                <div>
                  <h3>Request your free quote</h3>
                  <p>Fill out the short form above. Takes about 2 minutes. No obligation, ever.</p>
                </div>
              </div>
              <div className="how-step">
                <div className="how-step-num">2</div>
                <div>
                  <h3>I shop multiple carriers for you</h3>
                  <p>As an independent agent, I work for you, not one insurance company. I&apos;ll compare options and walk you through every one. No pressure.</p>
                </div>
              </div>
              <div className="how-step">
                <div className="how-step-num">3</div>
                <div>
                  <h3>Get covered</h3>
                  <p>Once you choose a plan, I handle the paperwork. Timing depends on the carrier and underwriting. No medical exam required.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="agent-section">
          <div className="agent-inner">
            {!agentPhotoFailed ? (
              <img src="/headshot.jpg" alt="Dustin McCormick" className="agent-photo" onError={() => setAgentPhotoFailed(true)} />
            ) : null}
            <div>
              <div className="agent-name">Dustin McCormick</div>
              <div className="agent-title">Licensed Independent Agent</div>
              <p className="agent-bio">I&apos;m an independent agent, not captive to any one carrier. That means I work for you, not an insurance company. I&apos;ll shop the market, explain what actually matters, and help you find coverage that fits your life and your budget.</p>
            </div>
          </div>
        </div>

        <section className="faq" id="faq">
          <div className="section-inner">
            <span className="section-label">Common Questions</span>
            <h2 className="section-title">Questions people ask before getting covered</h2>
            <div className="faq-list">
              {[
                {
                  q: "Do I qualify if I have health problems?",
                  a: "You may. Many plans only ask health questions. If other carriers decline you, I also offer guaranteed issue coverage for ages 50 to 80. The full benefit starts after two years, except for accidental death.",
                },
                {
                  q: "How much does it cost?",
                  a: "Your age, health, state, and coverage amount set the price. Get a free quote to see yours.",
                },
                {
                  q: "How fast can I get covered?",
                  a: "Timing depends on the carrier and underwriting. Some applications are approved and issued the same day.",
                },
                {
                  q: "Is this the same as life insurance?",
                  a: "Yes. It's whole life insurance in smaller amounts, often $5,000 to $25,000. It builds cash value and doesn't expire as long as premiums are paid.",
                },
              ].map((item, index) => {
                const isOpen = faqOpen === index;
                return (
                  <div className={`faq-item${isOpen ? " open" : ""}`} key={item.q}>
                    <button className="faq-q" onClick={() => setFaqOpen(isOpen ? null : index)}>
                      {item.q}
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9" /></svg>
                    </button>
                    <div className="faq-a">{item.a}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <div className="cta-section">
          <h2>Give your family peace of mind</h2>
          <p>Coverage that&apos;s affordable, simple, and built to last.</p>
          <a href="#get-quote" className="btn-white" onClick={handleQuoteLinkClick}>Get My Free Quote</a>
        </div>

        <div className="disclaimers">
          <div className="disclaimers-inner">
            <p>Final expense insurance is underwritten by various carriers. Policy features, availability, and pricing vary by state and carrier. Coverage is subject to underwriting approval.</p>
            <p>This is not a quote guarantee. Actual premium may vary based on age, health, state of residence, coverage amount, and carrier. Speak with a licensed agent for personalized information.</p>
            <p>Dustin McCormick is a licensed independent insurance agent. National Producer Number available upon request. Licensed in {LICENSED_STATES_TEXT}.</p>
          </div>
        </div>

      </div>

      <style jsx global>{`
        .fe-page {
          --bg: var(--bg-canvas, #F7F3EC);
          --bg-2: var(--bg-tint, #EFE9DF);
          --bg-dark: var(--ink-primary, #16201D);
          --sticky-offset: 84px;
          --text: var(--ink-primary, #16201D);
          --text-2: var(--ink-body, #454D49);
          --text-3: var(--ink-muted, #595F5B);
          --accent: var(--pine, #1E4D3B);
          --accent-hover: var(--pine-hover, #163A2C);
          --accent-light: var(--pine-soft, #E8F0EC);
          --accent-border: rgba(30, 77, 59, 0.25);
          --brass: var(--brass-text, #7A5618);
          --brass-bg: var(--bg-badge, #F5EFE4);
          --fe-gold-rule: #B69148;
          --white: var(--bg-surface, #FFFFFF);
          --border: var(--border-hairline, #DED5C7);
          --fe-border-strong: #CBBFA9;
          --green: var(--pine, #1E4D3B);
          --serif: var(--font-playfair), Georgia, serif;
          --sans: var(--font-source-sans), ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          --radius: 16px;
          --radius-control: 12px;
          --shadow: 0 8px 24px rgba(22, 32, 29, 0.06);
          --shadow-lg: 0 12px 32px rgba(22, 32, 29, 0.09);
          font-family: var(--sans);
          font-size: 17px;
          background: var(--bg);
          color: var(--text);
          line-height: 1.6;
          -webkit-font-smoothing: antialiased;
        }
        .fe-page *, .fe-page *::before, .fe-page *::after { box-sizing: border-box; margin: 0; padding: 0; }
        .fe-page { scroll-behavior: smooth; }
        .fe-page img { max-width: 100%; display: block; }
        .fe-page a { color: inherit; text-decoration: none; }
        .fe-page .hero {
          background: var(--bg);
          border-bottom: 1px solid var(--border);
          overflow: hidden;
        }
        .fe-page .hero-inner {
          max-width: 1120px;
          margin: 0 auto;
          padding: 48px 24px 56px;
          display: grid;
          grid-template-columns: 1fr 420px;
          gap: 48px;
          align-items: center;
        }
        .fe-page .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: var(--brass-bg);
          color: var(--brass);
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 6px 14px;
          border-radius: 999px;
          border: 1px solid rgba(182, 145, 72, 0.35);
          margin-bottom: 16px;
        }
        .fe-page .hero h1 {
          font-family: var(--serif);
          font-size: clamp(34px, 4.5vw, 52px);
          font-weight: 600;
          line-height: 1.12;
          letter-spacing: -0.025em;
          color: var(--text);
          margin-bottom: 16px;
        }
        .fe-page .hero h1 em { font-style: italic; color: var(--accent); }
        .fe-page .hero-sub {
          font-size: 18px;
          font-weight: 400;
          color: var(--text-2);
          line-height: 1.6;
          max-width: 54ch;
          margin-bottom: 24px;
        }
        .fe-page .hero-actions {
          display: flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
          margin-bottom: 12px;
        }
        .fe-page .btn-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 50px;
          background: var(--accent);
          color: var(--white);
          font-size: 16px;
          font-weight: 700;
          padding: 12px 28px;
          border-radius: var(--radius-control);
          transition: background-color 0.18s ease, transform 0.15s ease;
          box-shadow: 0 6px 18px rgba(30, 77, 59, 0.18);
        }
        .fe-page .btn-primary:hover { background: var(--accent-hover); transform: translateY(-1px); }
        .fe-page .hero-image-wrap { position: relative; }
        .fe-page .hero-img {
          width: 100%;
          height: 420px;
          object-fit: cover;
          border-radius: var(--radius);
          border: 1px solid var(--border);
          box-shadow: var(--shadow-lg);
        }
        .fe-page .hero-img-placeholder {
          width: 100%;
          height: 420px;
          border-radius: var(--radius);
          background: var(--bg-2);
          border: 1px solid var(--border);
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
          box-shadow: var(--shadow);
        }
        .fe-page .hero-img-placeholder svg { width: 48px; height: 48px; stroke: var(--text-3); fill: none; stroke-width: 1.25; }
        .fe-page .hero-img-placeholder span { font-size: 14px; color: var(--text-3); }
        .fe-page .agent-card {
          margin-top: 14px;
          background: var(--white);
          border: 1px solid var(--border);
          border-radius: var(--radius-control);
          padding: 12px 16px;
          box-shadow: var(--shadow);
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .fe-page .agent-avatar {
          width: 46px;
          height: 46px;
          border-radius: 50%;
          object-fit: cover;
          object-position: center top;
          border: 2px solid var(--fe-gold-rule);
          flex-shrink: 0;
        }
        .fe-page .agent-card-name { font-size: 15px; font-weight: 700; color: var(--text); line-height: 1.25; }
        .fe-page .agent-card-title { font-size: 13px; color: var(--text-3); margin-top: 2px; line-height: 1.25; }
        @media (max-width: 820px) {
          .fe-page .hero-inner { grid-template-columns: 1fr; gap: 28px; padding: 24px 16px 36px; }
          .fe-page .hero-img, .fe-page .hero-img-placeholder { height: 260px; }
          .fe-page .hero h1 { font-size: 34px; }
          .fe-page .hero-sub { font-size: 17px; }
          .fe-page .btn-primary { width: 100%; }
        }
        .fe-page .carriers {
          background: var(--bg-2);
          border-bottom: 1px solid var(--border);
          padding: 24px 16px;
        }
        .fe-page .carriers-inner {
          max-width: 1120px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 24px;
          flex-wrap: wrap;
        }
        .fe-page .carrier-points {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          flex-wrap: wrap;
        }
        .fe-page .carrier-point {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 16px;
          border-radius: 999px;
          background: var(--white);
          border: 1px solid var(--border);
          color: var(--text);
          font-size: 15px;
          font-weight: 600;
          box-shadow: var(--shadow);
        }
        .fe-page .carrier-point svg {
          width: 16px;
          height: 16px;
          stroke: var(--green);
          flex-shrink: 0;
        }
        .fe-page section { padding: 56px 24px; }
        @media (max-width: 760px) {
          .fe-page section { padding: 40px 16px; }
        }
        .fe-page .section-inner { max-width: 1120px; margin: 0 auto; }
        .fe-page .section-label {
          font-size: 13px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--brass);
          margin-bottom: 10px;
          display: block;
        }
        .fe-page .section-title {
          font-family: var(--serif);
          font-size: clamp(26px, 3.6vw, 38px);
          font-weight: 600;
          line-height: 1.15;
          letter-spacing: -0.02em;
          color: var(--text);
          margin-bottom: 14px;
        }
        .fe-page .section-desc {
          font-size: 17px;
          font-weight: 400;
          color: var(--text-2);
          line-height: 1.6;
          max-width: 60ch;
        }
        .fe-page .problem { background: var(--white); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); }
        .fe-page .problem-inner { max-width: 820px; margin: 0 auto; text-align: center; }
        .fe-page .problem .section-title { margin: 0 auto 32px; max-width: 600px; }
        .fe-page .stat-row {
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
          align-items: center;
          gap: 16px;
          max-width: 560px;
          margin: 0 auto 28px;
        }
        .fe-page .stat-box {
          background: var(--bg);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 24px 20px;
          text-align: center;
          min-width: 0;
        }
        .fe-page .stat-box.highlight {
          background: var(--brass-bg);
          border-color: rgba(182, 145, 72, 0.45);
        }
        .fe-page .stat-box .amount {
          font-family: var(--serif);
          font-size: clamp(28px, 6vw, 44px);
          font-weight: 600;
          color: var(--text);
          line-height: 1.05;
          margin-bottom: 8px;
        }
        .fe-page .stat-box.highlight .amount { color: var(--brass); }
        .fe-page .stat-box .label {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-3);
          text-transform: uppercase;
          letter-spacing: 0.06em;
          line-height: 1.35;
        }
        .fe-page .stat-vs {
          font-family: var(--serif);
          font-size: 22px;
          font-style: italic;
          font-weight: 600;
          color: var(--text-3);
          padding: 0 2px;
        }
        @media (max-width: 520px) {
          .fe-page .stat-row { gap: 10px; }
          .fe-page .stat-box { padding: 18px 10px; }
          .fe-page .stat-box .label { font-size: 12px; letter-spacing: 0.04em; }
          .fe-page .stat-vs { font-size: 18px; }
        }
        .fe-page .problem-text {
          font-size: 17px;
          font-weight: 400;
          color: var(--text-2);
          line-height: 1.65;
          max-width: 58ch;
          margin: 0 auto;
        }
        .fe-page .explainer { background: var(--bg); }
        .fe-page .explainer-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
          margin-top: 32px;
        }
        .fe-page .explainer-card {
          background: var(--white);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 28px 24px;
          box-shadow: var(--shadow);
        }
        .fe-page .explainer-num {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: var(--accent-light);
          border: 1px solid var(--accent-border);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--serif);
          font-size: 17px;
          font-weight: 600;
          color: var(--accent);
          margin-bottom: 16px;
        }
        .fe-page .explainer-card h3 {
          font-family: var(--serif);
          font-size: 21px;
          font-weight: 600;
          color: var(--text);
          line-height: 1.25;
          margin-bottom: 10px;
        }
        .fe-page .explainer-card p {
          font-size: 17px;
          font-weight: 400;
          color: var(--text-2);
          line-height: 1.6;
        }
        @media (max-width: 820px) { .fe-page .explainer-grid { grid-template-columns: 1fr; } }
        .fe-page .how { background: var(--white); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); }
        .fe-page .how-steps {
          display: flex;
          flex-direction: column;
          gap: 0;
          margin-top: 32px;
          max-width: 720px;
        }
        .fe-page .how-step {
          display: flex;
          gap: 18px;
          padding: 22px 0;
          border-bottom: 1px solid var(--border);
        }
        .fe-page .how-step:last-child { border-bottom: none; }
        .fe-page .how-step-num {
          flex-shrink: 0;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 1px solid var(--accent-border);
          background: var(--accent-light);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--serif);
          font-size: 16px;
          font-weight: 600;
          color: var(--accent);
          margin-top: 2px;
        }
        .fe-page .how-step h3 { font-family: var(--serif); font-size: 20px; font-weight: 600; color: var(--text); margin-bottom: 6px; line-height: 1.25; }
        .fe-page .how-step p { font-size: 17px; font-weight: 400; color: var(--text-2); line-height: 1.6; }
        .fe-page .agent-section { background: var(--bg-2); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); padding: 48px 24px; }
        .fe-page .agent-inner {
          max-width: 720px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          gap: 28px;
        }
        .fe-page .agent-photo {
          width: 108px;
          height: 108px;
          border-radius: 50%;
          object-fit: cover;
          object-position: center top;
          border: 3px solid var(--fe-gold-rule);
          flex-shrink: 0;
        }
        .fe-page .agent-name { font-family: var(--serif); font-size: 24px; font-weight: 600; color: var(--text); margin-bottom: 4px; }
        .fe-page .agent-title { font-size: 13px; color: var(--brass); font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; margin-bottom: 10px; }
        .fe-page .agent-bio { font-size: 17px; font-weight: 400; color: var(--text-2); line-height: 1.6; }
        @media (max-width: 540px) { .fe-page .agent-inner { flex-direction: column; text-align: center; } }
        .fe-page .faq { background: var(--white); }
        .fe-page .faq-list {
          margin-top: 32px;
          display: flex;
          flex-direction: column;
          gap: 0;
          max-width: 760px;
          border: 1px solid var(--border);
          border-radius: var(--radius);
          overflow: hidden;
          box-shadow: var(--shadow);
        }
        .fe-page .faq-item { border-bottom: 1px solid var(--border); }
        .fe-page .faq-item:last-child { border-bottom: none; }
        .fe-page .faq-q {
          width: 100%;
          background: none;
          border: none;
          padding: 20px 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          cursor: pointer;
          font-family: var(--sans);
          font-size: 17px;
          font-weight: 600;
          color: var(--text);
          text-align: left;
          transition: background-color 0.15s;
        }
        .fe-page .faq-q:hover { background: var(--bg); }
        .fe-page .faq-q svg { width: 18px; height: 18px; stroke: var(--accent); flex-shrink: 0; transition: transform 0.2s; }
        .fe-page .faq-item.open .faq-q svg { transform: rotate(180deg); }
        .fe-page .faq-a {
          display: none;
          padding: 0 24px 22px;
          font-size: 17px;
          font-weight: 400;
          color: var(--text-2);
          line-height: 1.6;
        }
        .fe-page .faq-item.open .faq-a { display: block; }
        .fe-page .form-section {
          background: var(--bg-2);
          border-top: 1px solid var(--border);
          scroll-margin-top: var(--sticky-offset);
        }
        .fe-page .form-wrap {
          max-width: 580px;
          margin: 0 auto;
          background: var(--white);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          overflow: hidden;
          box-shadow: var(--shadow-lg);
          scroll-margin-top: calc(var(--sticky-offset) + 16px);
        }
        .fe-page .form-progress {
          background: var(--bg);
          border-bottom: 1px solid var(--border);
          padding: 16px 24px;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .fe-page .progress-bar {
          flex: 1;
          height: 6px;
          background: var(--border);
          border-radius: 999px;
          overflow: hidden;
        }
        .fe-page .progress-fill {
          height: 100%;
          background: var(--accent);
          border-radius: 999px;
          transition: width 0.35s ease;
        }
        .fe-page .progress-label { font-size: 13px; color: var(--text-3); white-space: nowrap; font-weight: 600; }
        .fe-page .form-steps { padding: 32px 36px 28px; }
        @media (max-width: 480px) { .fe-page .form-steps { padding: 24px 20px 20px; } }
        .fe-page .form-step {
          display: none;
          scroll-margin-top: var(--sticky-offset);
        }
        .fe-page .form-step.active { display: block; animation: stepIn 0.22s ease; }
        @keyframes stepIn { from { opacity: 0; transform: translateX(12px); } to { opacity: 1; transform: translateX(0); } }
        .fe-page .step-question {
          font-family: var(--serif);
          font-size: 26px;
          font-weight: 600;
          color: var(--text);
          line-height: 1.25;
          margin-bottom: 8px;
          text-align: center;
        }
        .fe-page .step-why {
          font-size: 15px;
          color: var(--text-3);
          text-align: center;
          margin-bottom: 24px;
          line-height: 1.5;
        }
        .fe-page .field { min-width: 0; }
        .fe-page .field-label {
          display: block;
          font-size: 15px;
          font-weight: 700;
          color: var(--text);
          line-height: 1.3;
          margin-bottom: 6px;
          text-align: left;
        }
        .fe-page .field-error {
          font-size: 14px;
          font-weight: 600;
          color: var(--error, #B42318);
          line-height: 1.4;
          text-align: left;
          margin: -12px 0 16px;
        }
        .fe-page .step-input[aria-invalid='true'],
        .fe-page .step-select[aria-invalid='true'] { border-color: var(--error, #B42318); }
        .fe-page .step-input[aria-invalid='true']:focus,
        .fe-page .step-select[aria-invalid='true']:focus {
          border-color: var(--error, #B42318);
          box-shadow: 0 0 0 3px rgba(180, 35, 24, 0.16);
        }
        .fe-page .step-input {
          width: 100%;
          min-height: 50px;
          padding: 12px 16px;
          border: 1.5px solid var(--fe-border-strong);
          border-radius: var(--radius-control);
          font-family: var(--sans);
          font-size: 17px;
          font-weight: 400;
          color: var(--text);
          background: var(--white);
          outline: none;
          transition: border-color 0.15s, box-shadow 0.15s;
          text-align: left;
          margin-bottom: 20px;
        }
        .fe-page .step-input::placeholder { color: var(--text-3); font-size: 16px; }
        .fe-page .step-input:focus { border-color: var(--accent); box-shadow: 0 0 0 3px rgba(30, 77, 59, 0.16); }
        .fe-page .input-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 20px; }
        .fe-page .input-row .step-input { margin-bottom: 0; font-size: 17px; }
        @media (max-width: 480px) { .fe-page .input-row { grid-template-columns: 1fr; } }
        .fe-page .dob-row {
          display: grid;
          grid-template-columns: minmax(0, 1.7fr) minmax(84px, 0.8fr) minmax(110px, 1fr);
          gap: 10px;
          margin-bottom: 20px;
        }
        .fe-page .dob-row .dob-select {
          margin-bottom: 0;
          text-align: left;
        }
        .fe-page .dob-select-day,
        .fe-page .dob-select-year { text-align-last: center; }
        @media (max-width: 480px) {
          .fe-page .dob-row {
            grid-template-columns: 1.45fr 0.9fr 1fr;
            gap: 8px;
          }
          .fe-page .dob-select {
            padding-left: 10px;
            padding-right: 10px;
            font-size: 15px;
          }
        }
        .fe-page .step-select {
          width: 100%;
          min-height: 50px;
          padding: 12px 16px;
          border: 1.5px solid var(--fe-border-strong);
          border-radius: var(--radius-control);
          font-family: var(--sans);
          font-size: 17px;
          color: var(--text);
          background: var(--white);
          outline: none;
          cursor: pointer;
          transition: border-color 0.15s, box-shadow 0.15s;
          margin-bottom: 20px;
        }
        .fe-page .step-select:focus { border-color: var(--accent); box-shadow: 0 0 0 3px rgba(30, 77, 59, 0.16); }
        .fe-page .step-consent {
          cursor: pointer;
          display: flex;
          align-items: flex-start;
          gap: 12px;
          margin-bottom: 20px;
        }
        .fe-page .step-consent input[type='checkbox'] {
          width: 22px;
          height: 22px;
          min-width: 22px;
          min-height: 22px;
          margin-top: 2px;
          flex-shrink: 0;
          accent-color: var(--accent);
        }
        .fe-page .step-consent span { font-size: 13px; color: var(--text-3); line-height: 1.55; }
        .fe-page .step-consent a { color: var(--accent); font-weight: 600; text-decoration: underline; }
        .fe-page .submit-error {
          font-size: 14px;
          font-weight: 600;
          color: var(--error, #B42318);
          text-align: center;
          margin: 0 0 14px;
        }
        .fe-page .step-btn {
          width: 100%;
          min-height: 52px;
          padding: 14px;
          background: var(--accent);
          color: var(--white);
          font-family: var(--sans);
          font-size: 17px;
          font-weight: 700;
          border: none;
          border-radius: var(--radius-control);
          cursor: pointer;
          box-shadow: 0 6px 18px rgba(30, 77, 59, 0.2);
          transition: background-color 0.18s ease, transform 0.15s ease;
        }
        .fe-page .step-btn:hover { background: var(--accent-hover); transform: translateY(-1px); }
        .fe-page .step-btn:disabled { opacity: 0.55; cursor: not-allowed; transform: none; }
        .fe-page .step-back {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
          width: 100%;
          min-height: 44px;
          padding: 10px;
          background: none;
          border: none;
          font-family: var(--sans);
          font-size: 15px;
          font-weight: 600;
          color: var(--text-3);
          cursor: pointer;
          margin-top: 8px;
          transition: color 0.15s;
        }
        .fe-page .step-back:hover { color: var(--text); }
        .fe-page .form-confirm {
          display: none;
          padding: 40px 32px;
          text-align: center;
        }
        .fe-page .confirm-icon {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          background: var(--accent-light);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
        }
        .fe-page .confirm-icon svg { width: 28px; height: 28px; stroke: var(--green); fill: none; stroke-width: 2.5; }
        .fe-page .confirm-title {
          font-family: var(--serif);
          font-size: 26px;
          font-weight: 600;
          color: var(--text);
          margin-bottom: 10px;
        }
        .fe-page .confirm-sub {
          font-size: 16px;
          font-weight: 400;
          color: var(--text-2);
          line-height: 1.6;
          margin-bottom: 24px;
          max-width: 380px;
          margin-left: auto;
          margin-right: auto;
        }
        .fe-page .confirm-phone {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 18px;
          font-weight: 700;
          color: var(--accent);
        }
        @media (max-width: 480px) { .fe-page .form-confirm { padding: 32px 20px; } }
        .fe-page .disclaimers { background: var(--bg); border-top: 1px solid var(--border); padding: 32px 24px; }
        .fe-page .disclaimers-inner { max-width: 800px; margin: 0 auto; }
        .fe-page .disclaimers p { font-size: 13px; color: var(--text-3); line-height: 1.6; margin-bottom: 8px; }
        .fe-page .cta-section {
          background: var(--accent);
          padding: 56px 24px;
          text-align: center;
        }
        .fe-page .cta-section h2 {
          font-family: var(--serif);
          font-size: clamp(26px, 4vw, 36px);
          font-weight: 600;
          color: var(--white);
          margin-bottom: 10px;
          line-height: 1.2;
        }
        .fe-page .cta-section p {
          font-size: 17px;
          color: var(--accent-light);
          margin-bottom: 24px;
          font-weight: 400;
        }
        .fe-page .btn-white {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 50px;
          background: var(--white);
          color: var(--accent);
          font-size: 16px;
          font-weight: 700;
          padding: 12px 32px;
          border-radius: var(--radius-control);
          transition: background-color 0.15s ease, transform 0.15s ease;
        }
        .fe-page .btn-white:hover { background: var(--bg); transform: translateY(-1px); }
      `}</style>
    </SiteChrome>
  );
}

/*
---
*Last updated: 2026-09-02 22:45 ET | Updated by: Grok Bot*
*/
