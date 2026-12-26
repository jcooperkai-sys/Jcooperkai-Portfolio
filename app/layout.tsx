import type { Metadata, Viewport } from "next";
import "./globals.css";
import { DESCRIPTION, JsonLd, NAME, ORIGIN, PERSON_ID, WEBSITE_ID } from "./seo";

export const metadata: Metadata = {
  metadataBase: new URL(ORIGIN),
  title: NAME,
  description: DESCRIPTION,
  applicationName: NAME,
  authors: [{ name: "Cooper Eckert", url: "https://jcooperkai.com/" }],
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
  robots: { index: true, follow: true },
};

const siteJsonLd = {
  "@graph": [
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: `${ORIGIN}/`,
      name: NAME,
      alternateName: ["jcooperkai", "jcooperkai.com"],
      description: DESCRIPTION,
      inLanguage: "en-US",
      publisher: { "@id": PERSON_ID },
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: NAME,
      alternateName: ["Cooper", "jcooperkai"],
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
      sameAs: ["https://github.com/jcooperkai-sys", "https://x.com/jcooperkai", "https://orcid.org/0009-0001-5157-6718"],
    },
  ],
};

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
        <JsonLd data={siteJsonLd} />
        {children}
      </body>
    </html>
  );
}
