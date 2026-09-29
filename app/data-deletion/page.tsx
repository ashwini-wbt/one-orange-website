import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { contactEmail, ContactEmail, LegalSection } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Data Deletion Instructions | OneOrange",
  description: "Request deletion of your personal information and data associated with OneOrange and connected Meta services.",
  alternates: { canonical: "https://www.oneorangedigital.com/data-deletion/" },
};

const deletionEmail = `mailto:${contactEmail}?subject=${encodeURIComponent("OneOrange Data Deletion Request")}&body=${encodeURIComponent("Hello OneOrange,\n\nPlease delete my personal information.\n\nName:\nEmail or phone used with OneOrange:\nConnected app or service (if applicable):\nAccount, Page or business ID (if known):\nInformation I would like deleted:\n\nThank you.")}`;

export default function DataDeletion() {
  return (
    <LegalPage title="Data Deletion Instructions" description="You can request deletion of your personal information held by OneOrange, including information received through a connected Facebook, Instagram or other Meta service.">
      <LegalSection title="1. Send a deletion request">
        <ol>
          <li>Email <ContactEmail /> with the subject <strong>OneOrange Data Deletion Request</strong>.</li>
          <li>Include your name and the email address or phone number you used when contacting OneOrange.</li>
          <li>For a connected Meta service, include the app or service name and, if known, the relevant account, Page or business ID so we can locate the records.</li>
          <li>Tell us whether you want all personal information associated with you deleted or only information from a specific service.</li>
        </ol>
        <p>Do not send passwords, access tokens or other account secrets. You do not need to sign in to this website to send a request.</p>
        <a href={deletionEmail} className="mt-3 inline-flex min-h-12 items-center justify-center rounded-full bg-brand-orange px-6 py-3 font-semibold text-white !no-underline hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange">Email a deletion request</a>
        <p className="text-sm">This button opens your email app. Send the email to submit your request. You can also write directly to the address above.</p>
      </LegalSection>
      <LegalSection title="2. Disconnect a Meta integration">
        <p>You can also remove the connected application through your Facebook settings. Look for Apps and websites or Business integrations, select the relevant application and choose Remove. The available settings depend on the connection type and your account.</p>
        <p>Removing an integration revokes its access. To request deletion of information OneOrange has already received, also send the email described above. This request concerns information held by OneOrange; it does not delete your Facebook or Instagram account.</p>
      </LegalSection>
      <LegalSection title="3. What happens after you contact us">
        <p>We review your request and may ask for the minimum additional information needed to verify your identity or authority over a business account. Once verified, we will handle deletion of the relevant information from systems we control and coordinate with service providers where applicable.</p>
        <p>We will respond by email with the outcome or any further steps needed. Timing depends on the request and applicable legal requirements. You can ask for a status update by replying to the same email thread.</p>
      </LegalSection>
      <LegalSection title="4. Information that may need to be retained">
        <p>Some records may need to be retained to meet legal obligations, resolve disputes or protect against fraud. If an exception affects your request, we will explain it in our response. Deletion can prevent us from continuing services that depend on that information.</p>
        <p>For more about how we handle information, read our <Link href="/privacy-policy">Privacy Policy</Link>.</p>
      </LegalSection>
    </LegalPage>
  );
}
