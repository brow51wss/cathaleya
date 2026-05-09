import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import TrackedLink from "@/components/TrackedLink";

export const metadata: Metadata = {
  title: "Terms of Use — Cathaleya Souvenir",
  description:
    "Read the terms and conditions governing your use of the Cathaleya Souvenir website and our custom souvenir services.",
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

export default function TermsOfUse() {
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
            Terms of Use
          </h1>
          <p className="text-[#6B5E55] text-[15px] leading-[1.7] max-w-[540px] mx-auto">
            By using this website or engaging with our services, you agree to
            the following terms. Please read them carefully.
          </p>
          <p className="mt-4 font-[family-name:var(--font-montserrat)] text-[11px] tracking-[0.16em] uppercase text-[#B89A8A]">
            Last updated: April 2026
          </p>
        </div>
      </div>

      {/* Content */}
      <main className="bg-[#FFF8F2] py-[90px]">
        <div className="max-w-[760px] mx-auto px-10">

          <Section title="1. Acceptance of Terms">
            <p>
              By accessing or using the Cathaleya Souvenir website
              (cathaleyasouvenir.com) or by placing an inquiry or order with
              us, you agree to be bound by these Terms of Use. If you do not
              agree, please do not use this website or our services.
            </p>
            <p>
              We reserve the right to update these terms at any time. Changes
              take effect upon posting to this page. Continued use of the site
              or our services after any update constitutes acceptance of the
              revised terms.
            </p>
          </Section>

          <Section title="2. About Our Services">
            <p>
              Cathaleya Souvenir designs and produces custom, personalized
              souvenirs and keepsakes for events including — but not limited to
              — weddings, baptisms, birthdays, corporate events, graduations,
              and other milestone celebrations.
            </p>
            <p>
              All products are made to order. We do not maintain a
              ready-made inventory for purchase. Every item is crafted based on
              the specific details and preferences you provide during the
              inquiry process.
            </p>
          </Section>

          <Section title="3. Inquiries and Orders">
            <p>
              Submitting an inquiry through our contact form or messaging us via
              Facebook Messenger does not constitute a confirmed order.
              An order is only confirmed once:
            </p>
            <ul className="list-disc pl-6 flex flex-col gap-2">
              <li>We have acknowledged your inquiry and discussed your requirements</li>
              <li>A quote has been agreed upon by both parties</li>
              <li>A deposit or full payment (as agreed) has been received</li>
            </ul>
            <p>
              We will make every effort to respond to inquiries within 24 hours
              on business days. Response times may vary during peak seasons
              (e.g., December, Valentine&apos;s Day, Holy Week).
            </p>
          </Section>

          <Section title="4. Pricing and Payment">
            <p>
              Prices are quoted on a per-order basis depending on product type,
              quantity, materials, and customization requirements. All prices
              are in Philippine Pesos (PHP) unless otherwise stated.
            </p>
            <p>
              Payment terms, accepted methods, and deposit requirements will be
              communicated during the order confirmation process. Prices are
              subject to change without notice prior to order confirmation.
              Once a quote is agreed upon and a deposit is paid, the price is
              locked for that order.
            </p>
          </Section>

          <Section title="5. Customization, Proofs, and Approvals">
            <p>
              For personalized items, we will provide a digital proof or
              mockup for your review and approval before production begins.
              You are responsible for:
            </p>
            <ul className="list-disc pl-6 flex flex-col gap-2">
              <li>
                Reviewing all proofs carefully, including spelling, dates,
                names, and design details
              </li>
              <li>
                Providing timely approval or change requests within the agreed
                turnaround window
              </li>
              <li>
                Ensuring that any text, photos, or logos you supply do not
                infringe third-party intellectual property rights
              </li>
            </ul>
            <p>
              Cathaleya Souvenir is not liable for errors that were present in
              an approved proof. If a reprint is required due to client-approved
              errors, additional production costs will apply.
            </p>
          </Section>

          <Section title="6. Turnaround Times and Delivery">
            <p>
              Production and delivery timelines are estimated and provided
              during the order confirmation process. While we strive to meet
              every deadline, Cathaleya Souvenir is not liable for delays caused
              by:
            </p>
            <ul className="list-disc pl-6 flex flex-col gap-2">
              <li>Late receipt of client-provided materials or approvals</li>
              <li>
                Force majeure events including weather, natural disasters, or
                government-mandated disruptions
              </li>
              <li>Third-party courier delays outside our control</li>
            </ul>
            <p>
              We strongly encourage clients to place orders well in advance of
              their event date to allow sufficient production and delivery time.
            </p>
          </Section>

          <Section title="7. Cancellations and Refunds">
            <p>
              Because all products are made to order and production begins after
              proof approval, cancellations after production has started may
              result in forfeiture of the deposit or payment already made.
            </p>
            <p>
              If a product arrives defective or not as agreed, please contact us
              within 48 hours of receipt with photos of the issue. We will
              assess and offer an appropriate resolution, which may include
              replacement, reprint, or a partial refund, at our discretion.
            </p>
            <p>
              Refunds are not issued for errors approved by the client in the
              proof stage, or for changes of mind after production has begun.
            </p>
          </Section>

          <Section title="8. Intellectual Property">
            <p>
              All content on this website — including text, photographs, design
              elements, logos, and product images — is the property of
              Cathaleya Souvenir or used with permission from their respective
              owners. You may not reproduce, distribute, or use any site
              content for commercial purposes without our explicit written
              consent.
            </p>
            <p>
              By submitting photos, logos, or other materials to us for use in
              your order, you confirm that you have the rights or permission to
              use those materials and that their use does not infringe upon
              any third party&apos;s intellectual property rights. You grant
              Cathaleya Souvenir a limited license to use submitted materials
              solely to fulfill your order.
            </p>
            <p>
              We may photograph completed products and use those images for
              portfolio and marketing purposes (website, social media). If you
              prefer your order not be featured, please let us know in writing
              at the time of inquiry.
            </p>
          </Section>

          <Section title="9. User Conduct">
            <p>
              When using this website or communicating with us, you agree not
              to:
            </p>
            <ul className="list-disc pl-6 flex flex-col gap-2">
              <li>Submit false or misleading information</li>
              <li>
                Use the site in any way that could damage, disable, or impair
                its functionality
              </li>
              <li>
                Attempt to gain unauthorized access to any part of the website
                or our systems
              </li>
              <li>
                Use our contact form to send spam, unsolicited offers, or
                harmful content
              </li>
            </ul>
          </Section>

          <Section title="10. Limitation of Liability">
            <p>
              To the fullest extent permitted by applicable Philippine law,
              Cathaleya Souvenir shall not be liable for any indirect,
              incidental, or consequential damages arising from your use of
              this website or our services, including — but not limited to —
              loss of profits, data, or goodwill.
            </p>
            <p>
              Our total liability for any claim related to an order shall not
              exceed the amount actually paid by you for that specific order.
            </p>
          </Section>

          <Section title="11. Disclaimer of Warranties">
            <p>
              This website and its content are provided &ldquo;as is&rdquo;
              without any warranties, express or implied. We do not warrant
              that the site will be error-free, uninterrupted, or free from
              viruses or harmful components.
            </p>
            <p>
              Product photos on this site are representative and may vary
              slightly from the finished product due to screen color calibration
              and material variations.
            </p>
          </Section>

          <Section title="12. Governing Law">
            <p>
              These Terms of Use are governed by and construed in accordance
              with the laws of the Republic of the Philippines. Any dispute
              arising from these terms or your use of our services shall be
              subject to the exclusive jurisdiction of the appropriate courts
              in Manila, Philippines.
            </p>
          </Section>

          <Section title="13. Contact Us">
            <p>
              If you have any questions about these Terms of Use, please
              contact us:
            </p>
            <ul className="list-none pl-0 flex flex-col gap-2">
              <li>
                <strong className="text-[#1F1F1F] font-medium">Email:</strong>{" "}
                <TrackedLink
                  href="mailto:hello@cathaleyasouvenir.com"
                  eventName="email_click"
                  eventParams={{ click_source: "terms_of_use" }}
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
