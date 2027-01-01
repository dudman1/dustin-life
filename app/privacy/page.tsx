import { pageMetadata } from "@/lib/seo";
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_TEL } from "@/lib/contact";
import { LICENSED_STATES_TEXT } from "@/lib/licensing";
import SiteChrome from "@/app/components/SiteChrome";
import styles from "../dustinlife-v2.module.css";

export const metadata = pageMetadata({
  title: "Privacy Policy | Dustin McCormick",
  description:
    "Privacy policy for dustinlife.com — how your information is collected, used, and protected.",
  path: "/privacy",
});

export default function Privacy() {
  return (
    <SiteChrome current="privacy">
      <main className={styles.main}>
        <div className={styles.wrap}>
          <article className={styles.legalArticle}>
            <h1>Privacy Policy</h1>
            <p><strong>Effective Date:</strong> April 11, 2026</p>
            <p><strong>Last Updated:</strong> April 11, 2026</p>

            <h2>Who We Are</h2>
            <p>
              This website is operated by <strong>William Dustin McCormick (Dustin McCormick)</strong>,
              an independent life insurance agent licensed in {LICENSED_STATES_TEXT}.
            </p>
            <address className={styles.legalAddress}>
              William Dustin McCormick (Dustin McCormick)<br />
              101 W Big Beaver Rd Ste 345<br />
              Troy, MI 48084<br />
              Phone: <a href={`tel:${CONTACT_PHONE_TEL}`}>{CONTACT_PHONE_DISPLAY}</a><br />
              Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </address>

            <h2>Information We Collect</h2>
            <p>When you fill out a form on this website, we collect:</p>
            <ul>
              <li><strong>Name</strong> — to personalize our communication with you</li>
              <li><strong>Email address</strong> — to send you information about your quote or inquiry</li>
              <li><strong>Phone number</strong> — to call or text you about your insurance options</li>
              <li><strong>State of residence</strong> — to provide accurate coverage options for your area</li>
            </ul>
            <p>We do not collect Social Security numbers, financial account numbers, or health information through this website.</p>

            <h2>How We Use Your Information</h2>
            <ul>
              <li>Contact you about life insurance quotes and coverage options</li>
              <li>Send you information via phone, email, or text message (with your consent)</li>
              <li>Follow up on your inquiry and answer your questions</li>
              <li>Comply with insurance regulatory requirements</li>
            </ul>
            <p>We do not sell your personal information. We do not use your information for purposes unrelated to your insurance inquiry.</p>

            <h2>SMS Text Messaging</h2>
            <p>
              If you provide your phone number and consent to receive text messages,
              you may receive SMS messages from William Dustin McCormick (Dustin McCormick) related to
              your insurance inquiry, including appointment reminders, quote updates,
              and follow-up communications.
            </p>
            <ul>
              <li>Message frequency varies depending on your inquiry.</li>
              <li>Message and data rates may apply.</li>
              <li>Reply <strong>STOP</strong> at any time to opt out of text messages.</li>
              <li>Reply <strong>HELP</strong> for assistance.</li>
            </ul>
            <p>
              <strong>No mobile information will be shared with third parties/affiliates
              for marketing/promotional purposes. All other categories exclude text
              messaging originator opt-in data and consent; this information will not
              be shared with any third parties.</strong>
            </p>

            <h2>Information Sharing</h2>
            <ul>
              <li>Insurance carriers — to obtain quotes and process applications you have requested</li>
              <li>Our SMS service provider — solely for the purpose of delivering text messages you have consented to receive</li>
              <li>Regulatory authorities — if required by law or regulation</li>
            </ul>
            <p>We do not sell, rent, or share your personal information with any third party for marketing or promotional purposes.</p>

            <h2>Cookies and Tracking</h2>
            <p>
              This website may use cookies and similar tracking technologies, including
              the Facebook Pixel, to measure advertising effectiveness and improve
              your experience. You can control cookies through your browser settings.
            </p>

            <h2>Data Security</h2>
            <p>
              We take reasonable measures to protect your personal information from
              unauthorized access, disclosure, or destruction.
            </p>

            <h2>Your Rights</h2>
            <ul>
              <li>Request access to the personal information we hold about you</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your information</li>
              <li>Opt out of text messages at any time by replying STOP</li>
              <li>Opt out of emails by clicking the unsubscribe link in any email</li>
            </ul>

            <h2>Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. Changes will be
              posted on this page with an updated effective date.
            </p>

            <h2>Contact Us</h2>
            <address className={styles.legalAddress}>
              William Dustin McCormick (Dustin McCormick)<br />
              101 W Big Beaver Rd Ste 345<br />
              Troy, MI 48084<br />
              Phone: <a href={`tel:${CONTACT_PHONE_TEL}`}>{CONTACT_PHONE_DISPLAY}</a><br />
              Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </address>
          </article>
        </div>
      </main>
    </SiteChrome>
  );
}
