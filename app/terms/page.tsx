import { pageMetadata } from "@/lib/seo";
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_TEL } from "@/lib/contact";
import { LICENSED_STATES_TEXT } from "@/lib/licensing";
import SiteChrome from "@/app/components/SiteChrome";
import styles from "../dustinlife-v2.module.css";

export const metadata = pageMetadata({
  title: "Terms and Conditions | Dustin McCormick",
  description:
    "Terms and conditions for dustinlife.com — usage terms, SMS program details, and legal information.",
  path: "/terms",
});

export default function Terms() {
  return (
    <SiteChrome current="terms">
      <main className={styles.main}>
        <div className={styles.wrap}>
          <article className={styles.legalArticle}>
            <h1>Terms and Conditions</h1>
            <p><strong>Effective Date:</strong> April 11, 2026</p>
            <p><strong>Last Updated:</strong> April 11, 2026</p>

            <h2>About This Website</h2>
            <p>
              This website is operated by <strong>William Dustin McCormick (Dustin McCormick)</strong>,
              an independent life insurance agent licensed in {LICENSED_STATES_TEXT}.
              This site provides educational content about life insurance products,
              including life insurance, Indexed Universal Life (IUL), and Final Expense coverage,
              and offers visitors the ability to request quotes and schedule consultations.
            </p>
            <address className={styles.legalAddress}>
              William Dustin McCormick (Dustin McCormick)<br />
              101 W Big Beaver Rd Ste 345<br />
              Troy, MI 48084<br />
              Phone: <a href={`tel:${CONTACT_PHONE_TEL}`}>{CONTACT_PHONE_DISPLAY}</a><br />
              Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </address>

            <h2>Use of This Website</h2>
            <p>
              By accessing and using dustinlife.com, you agree to these Terms and Conditions.
              The information provided on this website is for general educational purposes only
              and does not constitute insurance advice, a policy offer, or a guarantee of coverage.
            </p>

            <h2>SMS Text Messaging Program</h2>
            <p>
              When you submit your phone number through a form on this website and provide
              consent by checking the SMS opt-in checkbox, you are enrolling in the
              <strong> dustinlife.com text messaging program</strong> operated by
              William Dustin McCormick (Dustin McCormick).
            </p>

            <h3>Program Description</h3>
            <p>You may receive text messages related to:</p>
            <ul>
              <li>Insurance quotes and coverage options you have requested</li>
              <li>Appointment reminders and scheduling confirmations</li>
              <li>Tuesday IUL education emails and SMS follow-ups for your review</li>
              <li>SMS alerts when you respond to a quote or express interest in coverage</li>
              <li>Policy application status updates and next steps</li>
              <li>Renewal reminders and annual review scheduling</li>
            </ul>

            <h3>Message Frequency</h3>
            <p>
              Message frequency varies based on your level of engagement. You may receive
              up to <strong>10 messages per week</strong> during active quote or application
              periods. Educational content is sent on a weekly basis (Tuesdays).
            </p>

            <h3>Fees</h3>
            <p>
              <strong>Message and data rates may apply.</strong> Standard messaging rates
              charged by your wireless carrier apply to all text messages sent and received.
            </p>

            <h3>Opt-Out Instructions</h3>
            <p>
              <strong>You may opt out of text messages at any time by replying STOP to any
              message you receive.</strong> You will receive a confirmation message upon
              opting out.
            </p>

            <h3>Help</h3>
            <p>
              <strong>Reply HELP at any time for assistance,</strong> or contact us directly:
            </p>
            <ul>
              <li>Phone: <a href={`tel:${CONTACT_PHONE_TEL}`}>{CONTACT_PHONE_DISPLAY}</a></li>
              <li>Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
            </ul>

            <h3>Carrier Liability</h3>
            <p>
              <strong>Carriers are not liable for delayed or undelivered messages.</strong>
            </p>

            <h3>Supported Carriers</h3>
            <p>
              This program supports all major U.S. carriers including AT&amp;T, T-Mobile,
              Verizon, Sprint, Boost Mobile, Cricket, Metro by T-Mobile, U.S. Cellular,
              and others.
            </p>

            <h2>Privacy</h2>
            <p>
              Please review our{" "}
              <a href="/privacy">Privacy Policy</a> for information on how we collect,
              use, and protect your personal data.
            </p>
            <p>
              <strong>No mobile information will be shared with third parties/affiliates
              for marketing/promotional purposes. All other categories exclude text
              messaging originator opt-in data and consent; this information will not
              be shared with any third parties.</strong>
            </p>

            <h2>Intellectual Property</h2>
            <p>
              All content on this website is the property of William Dustin McCormick (Dustin McCormick)
              unless otherwise noted. You may not reproduce, distribute, or modify any
              content without written permission.
            </p>

            <h2>Disclaimer of Warranties</h2>
            <p>
              This website and its content are provided &quot;as is&quot; without warranties of
              any kind, either express or implied.
            </p>

            <h2>Limitation of Liability</h2>
            <p>
              William Dustin McCormick (Dustin McCormick) shall not be liable for any direct, indirect,
              incidental, consequential, or punitive damages arising from your use
              of this website.
            </p>

            <h2>Changes to These Terms</h2>
            <p>
              We reserve the right to update these Terms and Conditions at any time.
              Changes will be posted on this page with an updated effective date.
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
