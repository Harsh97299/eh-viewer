import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export const metadata = {
  title: "EhViewer Terms & Conditions — Official Manga Comic Viewer App",
  description:
    "Terms and conditions for the official EhViewer app — a free, open-source manga comic viewer for Android. Review acceptable use, licensing, and disclaimers.",
  alternates: { canonical: "https://ehviewer.io/terms" },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://ehviewer.io" },
    { "@type": "ListItem", position: 2, name: "Terms & Conditions", item: "https://ehviewer.io/terms" },
  ],
};

export default function TermsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />
      <main className="min-h-screen bg-white text-[#202124] px-6 pt-28 pb-16">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold tracking-tight">Terms &amp; Conditions</h1>
          <p className="mt-2 text-sm text-[#80868B]">Last updated: June 9, 2026</p>

          <p className="mt-6 text-[#5F6368] leading-relaxed">
            These Terms &amp; Conditions govern your use of the official EhViewer
            app and the{" "}
            <a href="https://ehviewer.io" className="text-[#4586F3] hover:underline">
              ehviewer.io
            </a>{" "}
            website. By downloading, installing, or using EhViewer, you agree to
            these terms. If you do not agree, do not use the software.
          </p>

          <p className="mt-4 text-[#5F6368] leading-relaxed text-sm italic">
            Note: This document is informational boilerplate provided in good
            faith. It does not constitute certified legal advice. Consult a
            qualified attorney for jurisdiction-specific guidance.
          </p>

          {/* 1 */}
          <h2 className="mt-10 text-xl font-semibold text-[#202124]">
            1. Acceptance of Terms
          </h2>
          <p className="mt-4 text-[#5F6368] leading-relaxed">
            By accessing or using EhViewer — including downloading the APK,
            browsing ehviewer.io, or using any feature of the application — you
            confirm that you are at least 18 years old (or the age of majority in
            your jurisdiction) and that you agree to be bound by these Terms
            &amp; Conditions and our{" "}
            <Link href="/privacy-policy" className="text-[#4586F3] hover:underline">
              Privacy Policy
            </Link>
            .
          </p>

          {/* 2 */}
          <h2 className="mt-10 text-xl font-semibold text-[#202124]">
            2. License
          </h2>
          <p className="mt-4 text-[#5F6368] leading-relaxed">
            EhViewer is free software distributed under the{" "}
            <a
              href="https://www.gnu.org/licenses/gpl-3.0.html"
              className="text-[#4586F3] hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              GNU General Public License v3 (GPLv3)
            </a>
            . You are free to use, copy, modify, and redistribute the software
            under the terms of that licence. The full source code is publicly
            available on{" "}
            <a
              href="https://github.com/Ehviewer-Overhauled/Ehviewer"
              className="text-[#4586F3] hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            .
          </p>
          <p className="mt-4 text-[#5F6368] leading-relaxed">
            <strong className="text-[#202124]">Software provided as-is.</strong>{" "}
            EhViewer is provided without warranty of any kind, express or
            implied. The developers make no guarantees regarding functionality,
            availability, or fitness for a particular purpose.
          </p>

          {/* 3 */}
          <h2 className="mt-10 text-xl font-semibold text-[#202124]">
            3. Acceptable Use
          </h2>
          <p className="mt-4 text-[#5F6368] leading-relaxed">
            You agree to use EhViewer only for lawful purposes and in accordance
            with these Terms. You must not:
          </p>
          <ul className="mt-3 list-disc list-inside text-[#5F6368] leading-relaxed space-y-2">
            <li>
              Use EhViewer to access, download, or distribute content that
              infringes copyright or other intellectual property rights.
            </li>
            <li>
              Use EhViewer to access content that is illegal in your
              jurisdiction, including content that violates laws relating to
              obscenity, child protection, or privacy.
            </li>
            <li>
              Attempt to reverse-engineer, decompile, or tamper with EhViewer in
              a way that violates the GPLv3 licence terms.
            </li>
            <li>
              Use ehviewer.io in any way that could damage, disable, or impair
              the site or interfere with other users&apos; access.
            </li>
          </ul>

          {/* 4 */}
          <h2 className="mt-10 text-xl font-semibold text-[#202124]">
            4. Third-Party Content &amp; Sources
          </h2>
          <p className="mt-4 text-[#5F6368] leading-relaxed">
            EhViewer is a client application. It does not host, store, cache, or
            distribute any manga, comic, or other copyrighted content. All
            content you access through EhViewer is retrieved directly from
            third-party gallery sources that you configure within the app.
          </p>
          <p className="mt-4 text-[#5F6368] leading-relaxed">
            Those third-party sources operate under their own terms of service
            and privacy policies, which we do not control. You are solely
            responsible for complying with the terms of any source you connect
            to, and for ensuring that your use of that content is lawful in your
            jurisdiction.
          </p>

          {/* 5 */}
          <h2 className="mt-10 text-xl font-semibold text-[#202124]">
            5. Disclaimer of Warranties
          </h2>
          <p className="mt-4 text-[#5F6368] leading-relaxed">
            To the maximum extent permitted by applicable law, EhViewer and
            ehviewer.io are provided &ldquo;as is&rdquo; and &ldquo;as
            available,&rdquo; without any warranty of any kind. We expressly
            disclaim all warranties, whether express, implied, statutory, or
            otherwise, including but not limited to implied warranties of
            merchantability, fitness for a particular purpose, title, and
            non-infringement.
          </p>
          <p className="mt-4 text-[#5F6368] leading-relaxed">
            We do not warrant that EhViewer will be uninterrupted, error-free, or
            free of viruses or other harmful components, or that defects will be
            corrected.
          </p>

          {/* 6 */}
          <h2 className="mt-10 text-xl font-semibold text-[#202124]">
            6. Limitation of Liability
          </h2>
          <p className="mt-4 text-[#5F6368] leading-relaxed">
            To the fullest extent permitted by law, in no event shall the
            EhViewer developers or contributors be liable for any indirect,
            incidental, special, exemplary, consequential, or punitive damages —
            including but not limited to loss of data, loss of profits, or
            business interruption — arising out of or in connection with your use
            of EhViewer or ehviewer.io, even if advised of the possibility of
            such damages.
          </p>

          {/* 7 */}
          <h2 className="mt-10 text-xl font-semibold text-[#202124]">
            7. Changes to These Terms
          </h2>
          <p className="mt-4 text-[#5F6368] leading-relaxed">
            We may update these Terms &amp; Conditions from time to time. The
            &ldquo;Last updated&rdquo; date at the top of this page always
            reflects the most recent revision. Continued use of EhViewer after
            changes are posted constitutes your acceptance of the updated terms.
          </p>

          {/* 8 */}
          <h2 className="mt-10 text-xl font-semibold text-[#202124]">
            8. Contact
          </h2>
          <p className="mt-4 text-[#5F6368] leading-relaxed">
            Questions about these terms? Reach us via our{" "}
            <Link href="/contact" className="text-[#4586F3] hover:underline">
              contact page
            </Link>{" "}
            or email{" "}
            <a
              href="mailto:support@ehviewer.io"
              className="text-[#4586F3] hover:underline"
            >
              support@ehviewer.io
            </a>
            .
          </p>

          <p className="mt-12 text-sm text-[#80868B] leading-relaxed">
            EhViewer is free software distributed under the{" "}
            <a
              href="https://www.gnu.org/licenses/gpl-3.0.html"
              className="text-[#4586F3] hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              GNU General Public License v3
            </a>
            .
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
