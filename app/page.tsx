"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

type SubmissionState =
  | { kind: "success"; reference: string }
  | { kind: "error"; message: string }
  | null;

export default function Home() {
  const [submission, setSubmission] = useState<SubmissionState>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmission(null);
    setIsSubmitting(true);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    payload.consent = formData.has("consent") ? "true" : "false";

    try {
      const response = await fetch("/api/loan-applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as {
        message?: string;
        reference?: string;
      };

      if (!response.ok || !result.reference) {
        setSubmission({
          kind: "error",
          message: result.message ?? "We could not submit your enquiry. Please try again.",
        });
        return;
      }

      setSubmission({ kind: "success", reference: result.reference });
      form.reset();
    } catch {
      setSubmission({
        kind: "error",
        message: "We could not reach the service. Check your connection and try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="page-shell">
      <header className="topbar">
        <Link className="brand" href="/" aria-label="Harbour Lending home">
          <span className="brand-mark" aria-hidden="true">h</span>
          <span>harbour<span className="brand-light"> lending</span></span>
        </Link>
        <span className="topbar-help">Personal &amp; home loan enquiries</span>
      </header>

      <section className="intro" aria-labelledby="page-title">
        <div className="intro-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> A clearer way forward</p>
          <h1 id="page-title">Let&apos;s find a loan<br />that <em>works for you.</em></h1>
          <p className="intro-description">
            Tell us a little about what you need. A lending specialist will review your enquiry and help you understand your next steps.
          </p>
          <div className="trust-row">
            <span className="trust-icon" aria-hidden="true">✓</span>
            <span>Your details are handled with care and kept private.</span>
          </div>
        </div>
        <aside className="intro-note">
          <span className="note-icon" aria-hidden="true">✳</span>
          <p><strong>A good first step.</strong><br />This enquiry is obligation-free. It isn&apos;t a loan approval or credit decision.</p>
        </aside>
      </section>

      <section className="form-card" aria-labelledby="form-title">
        <div className="form-heading">
          <div>
            <p className="section-label">YOUR ENQUIRY</p>
            <h2 id="form-title">A few details to get started</h2>
          </div>
          <span className="required-note"><span aria-hidden="true">*</span> Required</span>
        </div>

        <form onSubmit={submitEnquiry}>
          <fieldset>
            <legend><span className="step-number">01</span> About you</legend>
            <div className="field-grid">
              <label className="field">
                <span>Full name <b aria-hidden="true">*</b></span>
                <input name="fullName" autoComplete="name" placeholder="e.g. Alex Taylor" required minLength={2} maxLength={100} />
              </label>
              <label className="field">
                <span>Email address <b aria-hidden="true">*</b></span>
                <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} />
              </label>
              <label className="field">
                <span>Contact number <b aria-hidden="true">*</b></span>
                <input name="phone" type="tel" autoComplete="tel" placeholder="+61 400 000 000" required minLength={8} maxLength={20} />
              </label>
              <label className="field">
                <span>Where do you live? <b aria-hidden="true">*</b></span>
                <select name="country" defaultValue="" required>
                  <option value="" disabled>Select a country</option>
                  <option value="AU">Australia</option>
                  <option value="NZ">New Zealand</option>
                </select>
              </label>
            </div>
          </fieldset>

          <fieldset>
            <legend><span className="step-number">02</span> What are you looking for?</legend>
            <div className="field-grid">
              <label className="field">
                <span>Loan type <b aria-hidden="true">*</b></span>
                <select name="loanType" defaultValue="" required>
                  <option value="" disabled>Choose a loan type</option>
                  <option value="home">Home loan</option>
                  <option value="personal">Personal loan</option>
                </select>
              </label>
              <label className="field">
                <span>Approximate amount <b aria-hidden="true">*</b></span>
                <div className="input-prefix">
                  <span aria-hidden="true">$</span>
                  <input name="loanAmount" type="number" inputMode="decimal" placeholder="e.g. 450,000" required min="1000" max="10000000" step="1000" />
                </div>
                <small>Enter an estimate in your local currency.</small>
              </label>
            </div>
          </fieldset>

          <fieldset>
            <legend><span className="step-number">03</span> A snapshot of your finances</legend>
            <p className="fieldset-hint">This helps us understand your circumstances. We&apos;ll discuss the details with you.</p>
            <div className="field-grid">
              <label className="field">
                <span>Annual income before tax <b aria-hidden="true">*</b></span>
                <div className="input-prefix">
                  <span aria-hidden="true">$</span>
                  <input name="annualIncome" type="number" inputMode="decimal" placeholder="e.g. 85,000" required min="0" max="100000000" step="1000" />
                </div>
              </label>
              <label className="field">
                <span>Employment situation <b aria-hidden="true">*</b></span>
                <select name="employmentStatus" defaultValue="" required>
                  <option value="" disabled>Select your situation</option>
                  <option value="employed">Employed</option>
                  <option value="self-employed">Self-employed</option>
                  <option value="contractor">Contractor</option>
                  <option value="other">Other / prefer to discuss</option>
                </select>
              </label>
              <label className="field">
                <span>Monthly living expenses <b aria-hidden="true">*</b></span>
                <div className="input-prefix">
                  <span aria-hidden="true">$</span>
                  <input name="monthlyExpenses" type="number" inputMode="decimal" placeholder="e.g. 3,200" required min="0" max="10000000" step="100" />
                </div>
              </label>
              <label className="field">
                <span>Monthly debt repayments <b aria-hidden="true">*</b></span>
                <div className="input-prefix">
                  <span aria-hidden="true">$</span>
                  <input name="monthlyDebtRepayments" type="number" inputMode="decimal" placeholder="e.g. 600" required min="0" max="10000000" step="100" />
                </div>
                <small>Include credit cards, personal loans or other repayments.</small>
              </label>
            </div>
          </fieldset>

          <div className="consent-row">
            <input id="consent" name="consent" type="checkbox" required />
            <label htmlFor="consent">
              I agree that Harbour Lending may contact me about this enquiry and handle my information in line with its privacy obligations. <b aria-hidden="true">*</b>
            </label>
          </div>

          {submission && (
            <div className={`feedback ${submission.kind}`} role={submission.kind === "error" ? "alert" : "status"}>
              {submission.kind === "success"
                ? <>Thanks — your enquiry is with our team. Your reference is <strong>{submission.reference}</strong>. This is not a loan approval.</>
                : submission.message}
            </div>
          )}

          <div className="submit-row">
            <p>By submitting, you&apos;re asking us to contact you — there&apos;s no obligation to proceed.</p>
            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Sending…" : "Send my enquiry"} <span aria-hidden="true">→</span>
            </button>
          </div>
        </form>
      </section>
      <footer className="footer">
        <span>© {new Date().getFullYear()} Harbour Lending</span>
        <span>We&apos;ll never assess or approve a loan based on this form alone.</span>
      </footer>
    </main>
  );
}
