import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { ContactEmail, LegalSection } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | OneOrange",
  description: "How OneOrange handles information from its website, services and connected Meta services, and how to request deletion.",
  alternates: { canonical: "https://www.oneorangedigital.com/privacy-policy/" },
};

export default function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy" description="This policy explains how OneOrange collects, uses and handles information when you use our website and services.">
      <LegalSection title="1. About this policy">
        <p>OneOrange (we, us or our) operates oneorangedigital.com and provides marketing services. This policy covers our website, enquiries and any OneOrange application or integration that links to this policy, including connections to Meta services.</p>
      </LegalSection>
      <LegalSection title="2. Information we collect">
        <ul>
          <li>Information you submit: your name, work email, phone number, brand website, advertising spend range, business challenges and messages sent through our forms or chat.</li>
          <li>Technical and usage information: browser and device details, IP address and interactions with the website that may be processed by our hosting, analytics and chat providers.</li>
          <li>If you connect a Meta service, information made available by the permissions you authorize. Depending on the connected feature, this may include your account identifier, profile information, business or Page identifiers, advertising information and content or messages needed to provide that feature.</li>
        </ul>
        <p>The information available through a Meta connection depends on the permissions requested and granted. You should review those permissions before connecting an account.</p>
      </LegalSection>
      <LegalSection title="3. How we use information">
        <p>We use information to respond to enquiries, discuss and deliver requested marketing services, communicate with you, operate and improve the website, troubleshoot problems and protect our services. Information from a connected Meta service is used to provide the features you authorize and support the related service.</p>
      </LegalSection>
      <LegalSection title="4. Service providers and sharing">
        <p>Our enquiry form sends submitted information to a Google Apps Script service for handling enquiries. Our website also loads Google Tag Manager and the EasyFunnel chat widget. These providers may process information needed to operate their services. Tags configured through Google Tag Manager may process usage information or use browser storage.</p>
        <p>Information may be shared with providers supporting hosting, communications, analytics and service delivery, where needed for those purposes. We may also disclose information where required by applicable law or to protect rights and security. Connected platforms process information under their own privacy policies.</p>
      </LegalSection>
      <LegalSection title="5. Cookies and browser settings">
        <p>Our website and third-party services may use cookies or similar technologies for functionality and measurement. You can manage cookies through your browser settings. Blocking these technologies may affect some website or chat features.</p>
      </LegalSection>
      <LegalSection title="6. Retention and security">
        <p>Information is retained for the purposes described above, including providing services, handling enquiries and meeting applicable record-keeping obligations. Retention depends on the type of information and the service involved. No internet transmission or storage system can be guaranteed to be completely secure.</p>
      </LegalSection>
      <LegalSection title="7. Your choices and data deletion">
        <p>You can contact <ContactEmail /> to request access to, correction of or deletion of information associated with you, or to ask us to stop sending marketing communications. Available rights depend on applicable law. We may need to verify your identity before acting on a request.</p>
        <p>For website information and connected Meta service data, follow our <Link href="/data-deletion">Data Deletion Instructions</Link>. You can also revoke an application&apos;s access through the connected platform&apos;s settings. Revoking access does not by itself request deletion of information already held by OneOrange.</p>
      </LegalSection>
      <LegalSection title="8. Updates and contact">
        <p>We may update this policy as our services change. The date above identifies the latest revision. Send privacy questions to <ContactEmail />.</p>
      </LegalSection>
    </LegalPage>
  );
}
