import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { ContactEmail, LegalSection } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | OneOrange",
  description: "How OneOrange handles information from its website, services, connected Meta services, Shopify stores and marketplace accounts, and how to request deletion.",
  alternates: { canonical: "https://www.oneorangedigital.com/privacy-policy/" },
};

export default function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy" updated="December 3, 2026" description="This policy explains how OneOrange collects, uses and handles information when you use our website, services and apps.">
      <LegalSection title="1. About this policy">
        <p>OneOrange (we, us or our) operates oneorangedigital.com and provides marketing services. This policy covers our website, enquiries and any OneOrange application or integration that links to this policy, including connections to Meta services, the One Orange Reports app for Shopify and connections to marketplace seller accounts.</p>
      </LegalSection>
      <LegalSection title="2. Information we collect">
        <ul>
          <li>Information you submit: your name, work email, phone number, brand website, advertising spend range, business challenges and messages sent through our forms or chat.</li>
          <li>Technical and usage information: browser and device details, IP address and interactions with the website that may be processed by our hosting, analytics and chat providers.</li>
          <li>If you connect a Meta service, information made available by the permissions you authorize. Depending on the connected feature, this may include your account identifier, profile information, business or Page identifiers, advertising information and content or messages needed to provide that feature.</li>
        </ul>
        <p>The information available through a Meta connection depends on the permissions requested and granted. You should review those permissions before connecting an account.</p>
      </LegalSection>
      <LegalSection title="3. Shopify stores: the One Orange Reports app">
        <p>One Orange Reports is our app for Shopify stores that are clients of OneOrange. It reads store data so that we can prepare that store&apos;s reports. The app is read-only. It cannot create, change or delete products, prices, orders, customers or settings, and it does not contact a store&apos;s customers.</p>
        <p>With the store owner&apos;s approval at install, the app reads:</p>
        <ul>
          <li>Orders: date and time, amounts, discounts, shipping and tax, items, payment and fulfilment status, cancellations, refunds and returns.</li>
          <li>Order location and source: the shipping city, state or province, country and postal code, and the landing page of the order.</li>
          <li>Products, inventory levels and store locations.</li>
          <li>Store reports and store details, such as the store name, web address, currency and time zone.</li>
        </ul>
        <p>We do not store customer names, email addresses, phone numbers, street addresses, payment card details or passwords from a Shopify store.</p>
        <p>For personal information about a store&apos;s customers, the store decides why and how it is used. We process it only on the store&apos;s behalf. If you are a customer of a store that uses the app, please contact that store first.</p>
      </LegalSection>
      <LegalSection title="4. Marketplace seller accounts">
        <p>Where a client gives us access to its seller or advertising accounts on marketplaces such as Amazon, Flipkart, Myntra and Nykaa, we read the business data those accounts make available under the access granted. Depending on the marketplace, this may include orders, sales, returns, settlements, product listings, inventory and advertising performance.</p>
        <p>We use this data to prepare the client&apos;s reports and to manage the marketplace work the client has asked us to do. We do not use it to contact a marketplace&apos;s buyers. Each marketplace decides what information its accounts expose, and processes information under its own policies.</p>
      </LegalSection>
      <LegalSection title="5. How we use information">
        <p>We use information to respond to enquiries, discuss and deliver requested marketing services, communicate with you, operate and improve the website, troubleshoot problems and protect our services. Information from a connected Meta service is used to provide the features you authorize and support the related service.</p>
        <p>Data from a connected Shopify store or marketplace account is used only to produce that client&apos;s own reports and to deliver the services that client has requested. We do not sell this data, use it to build advertising audiences or profiles of individual buyers, or show one client&apos;s data to another client.</p>
      </LegalSection>
      <LegalSection title="6. Service providers and sharing">
        <p>Our enquiry form sends submitted information to a Google Apps Script service for handling enquiries. Our website also loads Google Tag Manager and the EasyFunnel chat widget. These providers may process information needed to operate their services. Tags configured through Google Tag Manager may process usage information or use browser storage.</p>
        <p>Information may be shared with providers supporting hosting, communications, analytics and service delivery, where needed for those purposes. We may also disclose information where required by applicable law or to protect rights and security. Connected platforms process information under their own privacy policies.</p>
      </LegalSection>
      <LegalSection title="7. Cookies and browser settings">
        <p>Our website and third-party services may use cookies or similar technologies for functionality and measurement. You can manage cookies through your browser settings. Blocking these technologies may affect some website or chat features.</p>
      </LegalSection>
      <LegalSection title="8. Retention and security">
        <p>Information is retained for the purposes described above, including providing services, handling enquiries and meeting applicable record-keeping obligations. Retention depends on the type of information and the service involved. No internet transmission or storage system can be guaranteed to be completely secure.</p>
        <p>When One Orange Reports is uninstalled from a Shopify store, we stop reading that store, delete our access to it, and delete the data we hold for that store within 30 days. When Shopify sends us a request to delete a customer&apos;s data or a closed store&apos;s data, we act on it.</p>
      </LegalSection>
      <LegalSection title="9. Your choices and data deletion">
        <p>You can contact <ContactEmail /> to request access to, correction of or deletion of information associated with you, or to ask us to stop sending marketing communications. Available rights depend on applicable law. We may need to verify your identity before acting on a request.</p>
        <p>For website information and connected Meta service data, follow our <Link href="/data-deletion">Data Deletion Instructions</Link>. You can also revoke an application&apos;s access through the connected platform&apos;s settings. Revoking access does not by itself request deletion of information already held by OneOrange.</p>
        <p>A Shopify store can remove One Orange Reports at any time from Settings, then Apps and sales channels, in its Shopify admin. A client can also ask us to delete its store or marketplace data sooner by contacting us.</p>
      </LegalSection>
      <LegalSection title="10. Updates and contact">
        <p>We may update this policy as our services change. The date above identifies the latest revision. Send privacy questions to <ContactEmail />.</p>
      </LegalSection>
    </LegalPage>
  );
}
