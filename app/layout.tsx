import type { Metadata, Viewport } from "next";
import "./globals.css";

const DESCRIPTION =
  "Cooper Eckert (jcooperkai) is a software engineer at Hyperlapse in Florida, USA. This site lists his projects and how to reach him.";

export const metadata: Metadata = {
  metadataBase: new URL("https://jcooperkai.com"),
  title: "Cooper Eckert",
  description: DESCRIPTION,
  applicationName: "Cooper Eckert",
  authors: [{ name: "Cooper Eckert", url: "https://jcooperkai.com/" }],
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/favicon.ico?v=3", sizes: "any" },
      { url: "/assets/icon.svg", type: "image/svg+xml" },
      { url: "/assets/favicon-48.png?v=3", sizes: "48x48", type: "image/png" },
      { url: "/assets/favicon-96.png?v=3", sizes: "96x96", type: "image/png" },
      { url: "/assets/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: { url: "/assets/apple-touch-icon.png", sizes: "180x180" },
  },
  openGraph: {
    type: "website",
    title: "Cooper Eckert",
    url: "/",
    siteName: "Cooper Eckert",
    images: [{ url: "/assets/share.png", type: "image/png", width: 1200, height: 630, alt: "The JC logo beside the name Cooper Eckert" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cooper Eckert",
    images: ["/assets/share.png"],
  },
  robots: { index: true, follow: true },
};

/* Security: a fixed constant. No request data or user input reaches it, and "<" is escaped so it
   can never close the script tag. */
const personJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://jcooperkai.com/#website",
      url: "https://jcooperkai.com/",
      name: "Cooper Eckert",
      description: DESCRIPTION,
      inLanguage: "en-US",
      publisher: { "@id": "https://jcooperkai.com/#person" },
    },
    {
      "@type": "ProfilePage",
      "@id": "https://jcooperkai.com/#profile",
      url: "https://jcooperkai.com/",
      name: "Cooper Eckert",
      isPartOf: { "@id": "https://jcooperkai.com/#website" },
      dateModified: "2026-12-21",
      mainEntity: { "@id": "https://jcooperkai.com/#person" },
      primaryImageOfPage: "https://jcooperkai.com/assets/share.png",
    },
    {
      "@type": "Person",
      "@id": "https://jcooperkai.com/#person",
      name: "Cooper Eckert",
      alternateName: ["Cooper", "jcooperkai", "Cooper E."],
      description: DESCRIPTION,
      jobTitle: "Software Engineer",
      hasOccupation: { "@type": "Occupation", name: "Software Engineer" },
      url: "https://jcooperkai.com/",
      image: "https://jcooperkai.com/assets/jc-avatar.png",
      email: "mailto:jcooperkai@gmail.com",
      address: { "@type": "PostalAddress", addressRegion: "FL", addressCountry: "US" },
      homeLocation: { "@type": "Place", name: "Florida, USA" },
      worksFor: [
        { "@type": "Organization", name: "Hyperlapse", url: "https://hyperlapse.com/" },
      ],
      knowsAbout: [
        "Astronomy",
        "Software engineering",
        "Biology",
        "Machine learning",
        "Neural networks",
        "Reinforcement learning",
        "Computer vision",
        "Self-driving and motion planning",
        "Autonomous drones",
        "Operating systems",
        "Database engines",
        "Python",
        "C++",
        "TypeScript",
        "Rust",
      ],
      subjectOf: { "@type": "DigitalDocument", name: "Resume", url: "https://jcooperkai.com/resume" },
      sameAs: ["https://github.com/jcooperkai-sys", "https://x.com/jcooperkai"],
    },
  ],
}).replace(/</g, "\\u003c");

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personJsonLd }} />
        {children}
      </body>
    </html>
  );
}
