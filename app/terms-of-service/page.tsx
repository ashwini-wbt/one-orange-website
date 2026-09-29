import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { ContactEmail, LegalSection } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service | OneOrange",
  description: "Terms for using the OneOrange website and related services.",
  alternates: { canonical: "https://www.oneorangedigital.com/terms-of-service/" },
};

export default function TermsOfService() {
  return (
    <LegalPage title="Terms of Service" description="These terms describe the conditions for using the OneOrange website and related services.">
      <LegalSection title="1. Using our website">
        <p>By using oneorangedigital.com, you agree to these terms. If you do not agree, please discontinue use. If you act on behalf of a business, you must have authority to do so.</p>
      </LegalSection>
      <LegalSection title="2. Marketing services and enquiries">
        <p>OneOrange provides marketing services. Submitting an enquiry does not create a paid engagement. Service scope, fees, payment terms, deliverables and cancellation arrangements are agreed separately in writing. If a service agreement conflicts with these website terms, that agreement governs the relevant engagement.</p>
        <p>Examples, testimonials and past performance on this website do not guarantee future results. Outcomes depend on factors including your product, market, budget and platform conditions.</p>
      </LegalSection>
      <LegalSection title="3. Your responsibilities">
        <ul>
          <li>Provide accurate information and only submit information or materials you are authorized to share.</li>
          <li>Use the website and services lawfully and respect the rights and privacy of others.</li>
          <li>Do not attempt unauthorized access, distribute malicious software, send spam or disrupt our services.</li>
        </ul>
      </LegalSection>
      <LegalSection title="4. Connected platforms">
        <p>If you authorize a connection to Meta or another platform, you must have permission to connect the relevant account or business assets. Those platforms have their own terms and may change or restrict access. You can revoke access in the platform&apos;s settings; doing so may stop connected features from working.</p>
      </LegalSection>
      <LegalSection title="5. Website content">
        <p>The OneOrange name, branding and website content belong to OneOrange or their respective owners. You may view this website for information and to evaluate our services. Reusing protected content for other purposes requires permission from the relevant rights holder.</p>
      </LegalSection>
      <LegalSection title="6. Privacy and deletion">
        <p>Our <Link href="/privacy-policy">Privacy Policy</Link> explains how we handle information. To request deletion of information associated with you or a connected account, follow our <Link href="/data-deletion">Data Deletion Instructions</Link>.</p>
      </LegalSection>
      <LegalSection title="7. Availability and third-party services">
        <p>We aim to keep website information accurate and services available, but cannot guarantee uninterrupted access or error-free content. Third-party websites and platforms are operated by their respective providers. Nothing in these terms excludes rights or responsibilities that cannot be excluded under applicable law.</p>
      </LegalSection>
      <LegalSection title="8. Changes and questions">
        <p>We may update these terms as our website and services change, with the latest revision date shown above. For questions about these terms or an engagement, contact <ContactEmail />.</p>
      </LegalSection>
    </LegalPage>
  );
}
