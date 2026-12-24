import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ehviewer.io"),
  title: {
    default: "EhViewer — Best Manga Comic Viewer App for Android (Official App)",
    template: "%s | EhViewer",
  },
  description:
    "Download the official EhViewer app — the best manga comic viewer app for Android. Huge catalog, offline downloads, zoom reading, custom themes, and privacy-first browsing.",
  keywords: [
    "EhViewer",
    "EhViewer APK",
    "best manga comic viewer app",
    "official EhViewer app",
    "manga comic viewer",
    "manga reader app",
    "anime comic reader",
    "offline manga reader",
    "free manga app Android",
    "manga reader iOS",
    "download EhViewer",
  ],
  authors: [{ name: "EhViewer" }],
  creator: "EhViewer",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "EhViewer — Best Manga Comic Viewer App for Android (Official App)",
    description:
      "The official EhViewer app — best manga comic viewer for Android. Huge catalog, offline downloads, zoom, custom themes, privacy-first.",
    siteName: "EhViewer",
    images: [
      {
        url: "https://ehviewer.io/launcher_icon-web.png",
        width: 512,
        height: 512,
        alt: "EhViewer — Free Manga Reader for Android",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "EhViewer — Best Manga Comic Viewer App for Android",
    description:
      "Official EhViewer — best manga comic viewer app for Android. Offline downloads, zoom, custom themes.",
    images: ["https://ehviewer.io/launcher_icon-web.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: { canonical: "https://ehviewer.io" },
  icons: {
    icon: "/launcher_icon-web.svg",
    shortcut: "/launcher_icon-web.svg",
    apple: "/launcher_icon-web.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFFFFF",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full bg-white">
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-PWK9SHDM');`}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": "https://ehviewer.io/#website",
                  url: "https://ehviewer.io",
                  name: "EhViewer",
                  description:
                    "The official EhViewer app — best manga comic viewer app for Android. Free and open-source.",
                },
                {
                  "@type": "Organization",
                  "@id": "https://ehviewer.io/#organization",
                  name: "EhViewer",
                  url: "https://ehviewer.io",
                  logo: {
                    "@type": "ImageObject",
                    url: "https://ehviewer.io/launcher_icon-web.png",
                  },
                  sameAs: [
                    "https://github.com/Ehviewer-Overhauled/Ehviewer",
                  ],
                },
              ],
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
