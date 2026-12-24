import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export const metadata = {
  title: "EhViewer DMCA Policy — Official Manga Comic Viewer App",
  description:
    "DMCA copyright policy for the official EhViewer app. EhViewer is a client application and does not host content. Learn how to submit copyright notices.",
  alternates: { canonical: "https://ehviewer.io/dmca" },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://ehviewer.io" },
    { "@type": "ListItem", position: 2, name: "DMCA Policy", item: "https://ehviewer.io/dmca" },
  ],
};

export default function DmcaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />
      <main className="min-h-screen bg-white text-[#202124] px-6 pt-28 pb-16">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold tracking-tight">DMCA Policy</h1>
          <p className="mt-2 text-sm text-[#80868B]">Last updated: June 9, 2026</p>

          {/* 1 */}
          <h2 className="mt-10 text-xl font-semibold text-[#202124]">
            1. About EhViewer &amp; Content Hosting
          </h2>
          <p className="mt-4 text-[#5F6368] leading-relaxed">
            EhViewer is a free, open-source client application for Android. It
            does <strong className="text-[#202124]">not</strong> host, store,
            cache, serve, or distribute any manga, comic, image, or other
            copyrighted content. All content that a user accesses through
            EhViewer is retrieved directly from third-party gallery platforms
            that the user configures within the app. EhViewer has no control
            over, and no affiliation with, those third-party sources.
          </p>
          <p className="mt-4 text-[#5F6368] leading-relaxed">
            If you believe your copyrighted work is being made available without
            authorisation, the appropriate action is to contact the operator of
            the platform that is actually hosting the content, not EhViewer.
            See{" "}
            <a
              href="#contact-host"
              className="text-[#4586F3] hover:underline"
            >
              Section 6
            </a>{" "}
            for guidance.
          </p>

          {/* 2 */}
          <h2 className="mt-10 text-xl font-semibold text-[#202124]">
            2. DMCA &amp; Our Response
          </h2>
          <p className="mt-4 text-[#5F6368] leading-relaxed">
            EhViewer respects intellectual property rights and complies with the
            Digital Millennium Copyright Act (17 U.S.C. § 512). Although
            EhViewer does not host user content, we take copyright concerns
            seriously and will review any notice submitted to us.
          </p>
          <p className="mt-4 text-[#5F6368] leading-relaxed">
            If you believe that material accessible through our website
            (ehviewer.io) — such as screenshots, documentation, or other site
            content — infringes your copyright, you may submit a DMCA takedown
            notice to us as described below.
          </p>

          {/* 3 */}
          <h2 className="mt-10 text-xl font-semibold text-[#202124]">
            3. Filing a DMCA Notice
          </h2>
          <p className="mt-4 text-[#5F6368] leading-relaxed">
            To be valid under 17 U.S.C. § 512(c)(3), your written notice must
            include all of the following elements:
          </p>
          <ol className="mt-3 list-decimal list-inside text-[#5F6368] leading-relaxed space-y-2">
            <li>
              <strong className="text-[#202124]">Identification of the work.</strong>{" "}
              A description of the copyrighted work you claim has been infringed,
              or — if multiple works are covered — a representative list.
            </li>
            <li>
              <strong className="text-[#202124]">Identification of the material.</strong>{" "}
              The specific URL(s) on ehviewer.io where the allegedly infringing
              material appears, in enough detail for us to locate it.
            </li>
            <li>
              <strong className="text-[#202124]">Your contact information.</strong>{" "}
              Your full name, mailing address, telephone number, and email
              address.
            </li>
            <li>
              <strong className="text-[#202124]">Good-faith statement.</strong>{" "}
              A statement that you have a good-faith belief that the use of the
              material is not authorised by the copyright owner, its agent, or
              the law.
            </li>
            <li>
              <strong className="text-[#202124]">Accuracy statement.</strong>{" "}
              A statement that the information in the notice is accurate and,
              under penalty of perjury, that you are the copyright owner or
              authorised to act on the owner&apos;s behalf.
            </li>
            <li>
              <strong className="text-[#202124]">Signature.</strong>{" "}
              Your physical or electronic signature.
            </li>
          </ol>

          {/* 4 */}
          <h2 className="mt-10 text-xl font-semibold text-[#202124]">
            4. Designated DMCA Agent
          </h2>
          <p className="mt-4 text-[#5F6368] leading-relaxed">
            Send completed DMCA notices to our designated agent:
          </p>
          <div className="mt-4 p-4 rounded-xl bg-[#F8F9FA] border border-[#E8EAED] text-[#5F6368] text-sm leading-relaxed">
            <strong className="text-[#202124] block mb-1">EhViewer — DMCA Agent</strong>
            Email:{" "}
            <a
              href="mailto:support@ehviewer.io"
              className="text-[#4586F3] hover:underline"
            >
              support@ehviewer.io
            </a>
            <br />
            Subject line: <span className="font-mono text-xs bg-[#E8EAED] px-1.5 py-0.5 rounded">DMCA Notice</span>
          </div>
          <p className="mt-4 text-[#5F6368] leading-relaxed">
            We will acknowledge receipt of valid notices and respond promptly.
            Incomplete notices may be disregarded.
          </p>

          {/* 5 */}
          <h2 className="mt-10 text-xl font-semibold text-[#202124]">
            5. Counter-Notification
          </h2>
          <p className="mt-4 text-[#5F6368] leading-relaxed">
            If you believe that material was removed or disabled as a result of
            mistake or misidentification, you may submit a counter-notification
            to our designated agent. Under 17 U.S.C. § 512(g)(3), a valid
            counter-notification must include:
          </p>
          <ol className="mt-3 list-decimal list-inside text-[#5F6368] leading-relaxed space-y-2">
            <li>Your physical or electronic signature.</li>
            <li>
              Identification of the material that was removed and its location
              before it was removed.
            </li>
            <li>
              A statement under penalty of perjury that you have a good-faith
              belief the material was removed by mistake or misidentification.
            </li>
            <li>
              Your full name, address, and telephone number, and a statement
              that you consent to the jurisdiction of the Federal District Court
              for your district (or, if outside the US, any judicial district
              where EhViewer may be found), and that you will accept service of
              process from the claimant.
            </li>
          </ol>

          {/* 6 */}
          <h2 className="mt-10 text-xl font-semibold text-[#202124]">
            6. Repeat Infringers
          </h2>
          <p className="mt-4 text-[#5F6368] leading-relaxed">
            In appropriate circumstances and at our discretion, we may disable
            access to ehviewer.io for users who are determined to be repeat
            infringers.
          </p>

          {/* 7 */}
          <h2 id="contact-host" className="mt-10 text-xl font-semibold text-[#202124]">
            7. Content Hosted by Third Parties
          </h2>
          <p className="mt-4 text-[#5F6368] leading-relaxed">
            Because EhViewer does not store or serve content, DMCA notices
            concerning manga or other media accessible through the app should be
            directed to the platform that hosts the content — not to EhViewer.
          </p>
          <p className="mt-4 text-[#5F6368] leading-relaxed">
            If you are unsure which platform hosts a particular gallery, you can
            identify it from the URL displayed in the EhViewer app or from the
            gallery&apos;s source indicator. Each platform publishes its own
            DMCA or copyright contact information.
          </p>

          {/* 8 */}
          <h2 className="mt-10 text-xl font-semibold text-[#202124]">
            8. Questions
          </h2>
          <p className="mt-4 text-[#5F6368] leading-relaxed">
            For general questions about this policy, use our{" "}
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
