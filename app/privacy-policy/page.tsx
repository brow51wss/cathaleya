import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import TrackedLink from "@/components/TrackedLink";

export const metadata: Metadata = {
  title: "Privacy Policy — Cathaleya Souvenir",
  description:
    "Learn how Cathaleya Souvenir collects, uses, and protects your personal information in compliance with the Philippine Data Privacy Act (RA 10173).",
};

const Section = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <div className="mb-10">
    <h2
      className="font-[family-name:var(--font-bebas)] text-[28px] leading-[1.05] tracking-[0.02em] text-[#1F1F1F] mb-4"
    >
      {title}
    </h2>
    <div className="flex flex-col gap-3 text-[#6B5E55] leading-[1.75] text-base">
      {children}
    </div>
  </div>
);

export default function PrivacyPolicy() {
  return (
    <>
      <Nav />

      {/* Page hero */}
      <div className="bg-gradient-to-b from-[#FFF8F2] to-[#FBF1E8] pt-[140px] pb-[70px]">
        <div className="max-w-[1280px] mx-auto px-10 text-center">
          <p className="font-[family-name:var(--font-montserrat)] font-semibold text-[11px] tracking-[0.22em] uppercase text-[#C62839] mb-4">
            Legal
          </p>
          <h1
            className="font-[family-name:var(--font-bebas)] text-[54px] max-[720px]:text-[36px] leading-[1.05] tracking-[0.02em] text-[#1F1F1F] mb-5"
          >
            Privacy Policy
          </h1>
          <p className="text-[#6B5E55] text-[15px] leading-[1.7] max-w-[540px] mx-auto">
            Your privacy matters to us. This policy explains how we handle your
            personal information when you interact with Cathaleya Souvenir.
          </p>
          <p className="mt-4 font-[family-name:var(--font-montserrat)] text-[11px] tracking-[0.16em] uppercase text-[#B89A8A]">
            Last updated: April 2026
          </p>
        </div>
      </div>

      {/* Content */}
      <main className="bg-[#FFF8F2] py-[90px]">
        <div className="max-w-[760px] mx-auto px-10">

          <Section title="1. Who We Are">
            <p>
              Cathaleya Souvenir is a personalized souvenir and keepsake shop
              based in Sta. Cruz, Manila, Philippines. We craft custom souvenirs
              for weddings, baptisms, birthdays, corporate events, and other
              meaningful occasions.
            </p>
            <p>
              For any privacy-related questions, you may reach us at{" "}
              <TrackedLink
                href="mailto:hello@cathaleyasouvenir.com"
                eventName="email_click"
                eventParams={{ click_source: "privacy_policy" }}
                className="text-[#C62839] hover:text-[#A41D2D] transition-colors underline underline-offset-2"
              >
                hello@cathaleyasouvenir.com
              </TrackedLink>{" "}
              or call us at 0916 697 3667.
            </p>
          </Section>

          <Section title="2. Information We Collect">
            <p>
              We only collect information you voluntarily provide. When you
              submit our contact or inquiry form, we collect:
            </p>
            <ul className="list-disc pl-6 flex flex-col gap-2">
              <li>Full name</li>
              <li>Email address</li>
              <li>Phone number</li>
              <li>Event type and preferred date</li>
              <li>Any message or details you include in your inquiry</li>
            </ul>
            <p>
              We do not collect payment information through this website. Order
              and payment details are handled directly between you and our team.
            </p>
          </Section>

          <Section title="3. How We Use Your Information">
            <p>
              Information submitted through the contact form is used exclusively
              to:
            </p>
            <ul className="list-disc pl-6 flex flex-col gap-2">
              <li>Respond to your inquiry within 24 hours</li>
              <li>Discuss your souvenir requirements and provide a quote</li>
              <li>Coordinate order fulfillment and delivery details</li>
              <li>Send follow-up messages related to your inquiry or order</li>
            </ul>
            <p>
              We do not use your personal information for marketing to third
              parties, and we do not sell, rent, or trade your data under any
              circumstances.
            </p>
          </Section>

          <Section title="4. How We Send and Store Your Data">
            <p>
              Inquiries submitted through our contact form are transmitted via{" "}
              <strong className="text-[#1F1F1F] font-medium">Resend</strong> (resend.com),
              a transactional email service. Your message is delivered directly
              to our inbox. Resend processes data in accordance with their own
              privacy policy and industry-standard security measures.
            </p>
            <p>
              We retain inquiry information only as long as necessary to fulfill
              your request or comply with applicable legal obligations. We do
              not operate a customer database or CRM that stores your data
              long-term without your knowledge.
            </p>
          </Section>

          <Section title="5. Analytics and Site Tracking">
            <p>
              To improve our website experience, we use the following analytics
              tools:
            </p>
            <ul className="list-disc pl-6 flex flex-col gap-2">
              <li>
                <strong className="text-[#1F1F1F] font-medium">
                  Google Analytics (GA4)
                </strong>{" "}
                — collects anonymized usage data such as page views, session
                duration, and device type. No personally identifiable
                information is linked to these analytics.
              </li>
              <li>
                <strong className="text-[#1F1F1F] font-medium">
                  Microsoft Clarity
                </strong>{" "}
                — records anonymized session replays and heatmaps to help us
                understand how visitors interact with our pages.
              </li>
            </ul>
            <p>
              Both tools use cookies and similar technologies. You may opt out
              of Google Analytics via the{" "}
              <a
                href="https://tools.google.com/dlpage/gaoptout"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C62839] hover:text-[#A41D2D] transition-colors underline underline-offset-2"
              >
                Google Analytics Opt-out Browser Add-on
              </a>
              .
            </p>
          </Section>

          <Section title="6. Facebook Messenger">
            <p>
              Our website includes a Messenger button that links to our
              Facebook page. If you choose to message us through Facebook
              Messenger, your conversation is subject to{" "}
              <a
                href="https://www.facebook.com/privacy/policy/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C62839] hover:text-[#A41D2D] transition-colors underline underline-offset-2"
              >
                Meta&apos;s Privacy Policy
              </a>
              . We do not control how Meta processes data exchanged through
              Messenger.
            </p>
          </Section>

          <Section title="7. Cookies">
            <p>
              This website uses cookies primarily for analytics purposes (see
              Section 5). We do not use cookies to track your activity across
              other websites or serve you targeted advertisements.
            </p>
            <p>
              You can control or delete cookies through your browser settings
              at any time. Disabling cookies may affect the functionality of
              analytics tools but will not impact your ability to use the site
              or submit inquiries.
            </p>
          </Section>

          <Section title="8. Your Rights Under Philippine Law">
            <p>
              Under the{" "}
              <strong className="text-[#1F1F1F] font-medium">
                Philippine Data Privacy Act of 2012 (Republic Act No. 10173)
              </strong>
              , you have the right to:
            </p>
            <ul className="list-disc pl-6 flex flex-col gap-2">
              <li>Be informed about how your data is collected and used</li>
              <li>Access personal information we hold about you</li>
              <li>
                Request correction of inaccurate or incomplete personal data
              </li>
              <li>
                Request deletion of your personal data, subject to our legal
                obligations
              </li>
              <li>
                File a complaint with the{" "}
                <a
                  href="https://www.privacy.gov.ph"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C62839] hover:text-[#A41D2D] transition-colors underline underline-offset-2"
                >
                  National Privacy Commission (NPC)
                </a>{" "}
                if you believe your rights have been violated
              </li>
            </ul>
            <p>
              To exercise any of these rights, please contact us directly at{" "}
              <TrackedLink
                href="mailto:hello@cathaleyasouvenir.com"
                eventName="email_click"
                eventParams={{ click_source: "privacy_policy" }}
                className="text-[#C62839] hover:text-[#A41D2D] transition-colors underline underline-offset-2"
              >
                hello@cathaleyasouvenir.com
              </TrackedLink>
              .
            </p>
          </Section>

          <Section title="9. Data Security">
            <p>
              We take reasonable precautions to protect your personal
              information from unauthorized access, disclosure, or misuse. Our
              contact form is transmitted over HTTPS, and we rely on
              reputable third-party services (Resend, Google, Microsoft) that
              maintain their own security standards.
            </p>
            <p>
              No method of transmission over the internet is 100% secure.
              While we do our best to protect your data, we cannot guarantee
              absolute security.
            </p>
          </Section>

          <Section title="10. Third-Party Links">
            <p>
              Our website may contain links to external sites (e.g., our
              Facebook page). This Privacy Policy applies only to
              cathaleyasouvenir.com. We are not responsible for the privacy
              practices of third-party websites and encourage you to review
              their policies independently.
            </p>
          </Section>

          <Section title="11. Children's Privacy">
            <p>
              Our website and services are not directed at children under 13
              years of age. We do not knowingly collect personal information
              from children. If you believe a child has submitted personal
              data through our site, please contact us so we can delete it.
            </p>
          </Section>

          <Section title="12. Changes to This Policy">
            <p>
              We may update this Privacy Policy from time to time to reflect
              changes in our practices or applicable law. The &ldquo;Last
              updated&rdquo; date at the top of this page will reflect the most
              recent revision. Continued use of the site after any changes
              constitutes acceptance of the updated policy.
            </p>
          </Section>

          <Section title="13. Contact Us">
            <p>
              If you have any questions, concerns, or requests regarding this
              Privacy Policy or your personal data, please reach out to us:
            </p>
            <ul className="list-none pl-0 flex flex-col gap-2">
              <li>
                <strong className="text-[#1F1F1F] font-medium">Email:</strong>{" "}
                <TrackedLink
                  href="mailto:hello@cathaleyasouvenir.com"
                  eventName="email_click"
                  eventParams={{ click_source: "privacy_policy" }}
                  className="text-[#C62839] hover:text-[#A41D2D] transition-colors underline underline-offset-2"
                >
                  hello@cathaleyasouvenir.com
                </TrackedLink>
              </li>
              <li>
                <strong className="text-[#1F1F1F] font-medium">Phone:</strong>{" "}
                <a href="tel:+639166973667" className="text-[#C62839] hover:text-[#A41D2D] transition-colors underline underline-offset-2">
                  0916 697 3667
                </a>
              </li>
              <li>
                <strong className="text-[#1F1F1F] font-medium">Address:</strong>{" "}
                Brgy. 310, 985 Quezon Blvd., Sta. Cruz, Manila, Philippines
              </li>
            </ul>
          </Section>

        </div>
      </main>

      <Footer />
    </>
  );
}
