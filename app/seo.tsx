import type { Metadata } from "next";

export const ORIGIN = "https://jcooperkai.com";
export const NAME = "Cooper Eckert";
export const DESCRIPTION =
  "Cooper Eckert (jcooperkai) is a software engineer at Hyperlapse in Florida, USA.";
export const PERSON_ID = `${ORIGIN}/#person`;
export const WEBSITE_ID = `${ORIGIN}/#website`;

export function pageMetadata({ title, description, path, published }: {
  title: string;
  description: string;
  path: string;
  published?: string;
}): Metadata {
  const shared = {
    title,
    description,
    url: path,
    siteName: NAME,
    locale: "en_US",
    images: [{ url: "/assets/share.png", type: "image/png", width: 1200, height: 630, alt: "The JC logo beside the name Cooper Eckert" }],
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: published
      ? { ...shared, type: "article", publishedTime: published, authors: [`${ORIGIN}/`] }
      : { ...shared, type: "website" },
    twitter: { card: "summary_large_image", creator: "@jcooperkai", title, description, images: ["/assets/share.png"] },
  };
}

/* Security: callers pass only constants from this repo, never request data, and "<" is escaped so
   the value can never close the script tag. */
export function JsonLd({ data }: { data: object }) {
  const json = JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export function PageJsonLd({ type = "WebPage", name, path }: { type?: string; name: string; path: string }) {
  const url = ORIGIN + path;
  const data = {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    inLanguage: "en-US",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": PERSON_ID },
  };
  return <JsonLd data={data} />;
}
