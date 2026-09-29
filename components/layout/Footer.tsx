import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-gray-100 bg-white px-6 py-10">
      <nav aria-label="Legal" className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-gray-600">
        <Link className="hover:text-brand-orange focus-visible:underline" href="/privacy-policy">Privacy Policy</Link>
        <Link className="hover:text-brand-orange focus-visible:underline" href="/terms-of-service">Terms of Service</Link>
        <Link className="hover:text-brand-orange focus-visible:underline" href="/data-deletion">Data Deletion</Link>
      </nav>
      <p className="mt-5 text-center text-sm text-gray-500">© 2026 OneOrange. All rights reserved.</p>
    </footer>
  );
}
