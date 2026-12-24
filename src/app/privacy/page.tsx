import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Privacy Policy — lottaprojects",
  description: "Privacy policy for the lottaprojects.com website.",
};

const linkClassName =
  "text-foreground underline underline-offset-4 transition-opacity hover:opacity-70";

export default function PrivacyPage() {
  return (
    <PageShell title="Privacy Policy">
      <p>Last updated: December 2026</p>

      <div>
        <p className="text-foreground font-medium">
          1. Controller (Art. 13(1)(a) GDPR)
        </p>
        <p>Deus Vult GmbH</p>
        <p>Neue Mainzer Str. 84, 60311 Frankfurt am Main, Germany</p>
        <p>Represented by Managing Directors: Martino Klapez, Valerius Schleich</p>
        <p>
          Contact:{" "}
          <a href="mailto:hello@lottaprojects.com" className={linkClassName}>
            hello@lottaprojects.com
          </a>
        </p>
      </div>

      <div>
        <p className="text-foreground font-medium">2. Scope</p>
        <p>
          This privacy policy applies exclusively to this website
          (lottaprojects.com) and to email inquiries sent to
          hello@lottaprojects.com.
        </p>
      </div>

      <div>
        <p className="text-foreground font-medium">
          3. Hosting &amp; Server Log Files
        </p>
        <p>
          This website is hosted by Vercel Inc., 440 N Barranca Ave #4133,
          Covina, CA 91723, USA.
        </p>
        <p>
          When you visit the website, technical server log data is processed
          automatically to deliver the website reliably and securely. This
          includes your IP address, the date and time of the request, the
          requested URL, the HTTP status code, the browser and operating system
          user agent, and the referrer.
        </p>
        <p>
          Legal basis: Art. 6(1)(f) GDPR (legitimate interest in secure, stable
          website operation).
        </p>
        <p>
          Storage duration: Server log data is automatically deleted once it is
          no longer required for technical operation or a security
          investigation.
        </p>
        <p>
          Processor and US data transfer: This data is processed under a Data
          Processing Agreement (Art. 28 GDPR) with Vercel Inc. Transfers to the
          United States are safeguarded by Vercel Inc.&apos;s certification
          under the EU–US Data Privacy Framework (DPF) and EU Standard
          Contractual Clauses (SCCs) pursuant to Art. 46(2)(c) GDPR.
        </p>
      </div>

      <div>
        <p className="text-foreground font-medium">
          4. Cookies, Local Storage &amp; Tracking
        </p>
        <p>
          This website sets no cookies and uses no browser storage
          (localStorage / sessionStorage). All fonts are hosted locally, without
          third-party font requests. The website uses no analytics or tracking
          tools.
        </p>
      </div>

      <div>
        <p className="text-foreground font-medium">5. Email Contact</p>
        <p>
          When you contact hello@lottaprojects.com, the sender&apos;s email
          address, message content, and metadata are processed solely to answer
          the inquiry.
        </p>
        <p>
          Legal basis: Art. 6(1)(b) GDPR for pre-contractual or contractual
          inquiries, or Art. 6(1)(f) GDPR for the legitimate interest in
          handling general inquiries.
        </p>
        <p>
          Storage duration: Inquiry data is deleted once the inquiry is
          resolved, unless statutory retention periods (for example under
          German commercial or tax law, HGB/AO) require longer storage.
        </p>
      </div>

      <div>
        <p className="text-foreground font-medium">
          6. Your Rights under the GDPR
        </p>
        <p>You have the following rights:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Access (Art. 15 GDPR)</li>
          <li>Rectification (Art. 16 GDPR)</li>
          <li>Erasure (Art. 17 GDPR)</li>
          <li>Restriction of processing (Art. 18 GDPR)</li>
          <li>Data portability (Art. 20 GDPR)</li>
          <li>
            Right to object (Art. 21 GDPR) to processing based on Art. 6(1)(f)
            GDPR
          </li>
          <li>
            Right to withdraw consent (Art. 7(3) GDPR) where processing is based
            on consent
          </li>
        </ul>
        <p>
          You also have the right to lodge a complaint with a supervisory
          authority (Art. 77 GDPR). The competent authority for us is:
        </p>
        <p>Der Hessische Beauftragte für Datenschutz und Informationsfreiheit (HBDI)</p>
        <p>Wilhelmstraße 7, 65185 Wiesbaden, Germany</p>
        <p>
          <a
            href="https://datenschutz.hessen.de"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClassName}
          >
            https://datenschutz.hessen.de
          </a>
        </p>
      </div>
    </PageShell>
  );
}
