import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd, ORIGIN, pageMetadata, PERSON_ID, WEBSITE_ID } from "../../seo";
import { Site } from "../../site";
import transcripts from "../transcripts.json";
import { fullTitle, paperDate, papers } from "../papers";

type Props = { params: Promise<{ slug: string }> };

async function getPaper({ params }: Props) {
  const { slug } = await params;
  return papers.find((paper) => paper.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const paper = await getPaper(props);
  const { title, slug, description, date } = paper;
  return {
    ...pageMetadata({ title, description, path: `/blog/${slug}`, published: date }),
    other: {
      citation_title: fullTitle(paper),
      citation_author: "Jeffery Eckert",
      citation_publication_date: date.replaceAll("-", "/"),
      citation_pdf_url: `${ORIGIN}/astronomy/${slug}.pdf`,
    },
  };
}

export default async function Paper(props: Props) {
  const paper = await getPaper(props);
  const { slug, title, description, date, updated, pages, zenodo, alphaXiv } = paper;
  const pdf = `/astronomy/${slug}.pdf`;
  const url = `${ORIGIN}/blog/${slug}`;
  const articleJsonLd = {
    "@graph": [
      {
        "@type": "ScholarlyArticle",
        "@id": `${url}#article`,
        url,
        mainEntityOfPage: url,
        headline: fullTitle(paper),
        description,
        image: `${ORIGIN}/astronomy/${slug}/1.webp`,
        datePublished: date,
        dateModified: updated,
        inLanguage: "en-US",
        author: { "@type": "Person", "@id": PERSON_ID, name: "Cooper Eckert", url: `${ORIGIN}/` },
        isPartOf: { "@id": WEBSITE_ID },
        encoding: { "@type": "MediaObject", contentUrl: ORIGIN + pdf, encodingFormat: "application/pdf" },
        sameAs: [`https://zenodo.org/records/${zenodo}`, `https://www.alphaxiv.org/abs/${alphaXiv}`],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${ORIGIN}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${ORIGIN}/blog` },
          { "@type": "ListItem", position: 3, name: title, item: url },
        ],
      },
    ],
  };
  return (
    <Site>
      <JsonLd data={articleJsonLd} />
      <article className="prose">
        <h1>{title}</h1>
        <p className="meta"><time dateTime={date}>{paperDate.format(new Date(date))}</time></p>
        <nav className="paper-links" aria-label="Paper links">
          <a href={pdf}>Open PDF</a>
          <a href={`https://zenodo.org/records/${zenodo}`} rel="noopener noreferrer">Zenodo</a>
          <a href={`https://www.alphaxiv.org/abs/${alphaXiv}`} rel="noopener noreferrer">alphaXiv</a>
        </nav>
        <details className="transcript">
          <summary>Read as text</summary>
          <p className="meta">Extracted from the PDF. Some equations and tables may lose formatting.</p>
          {transcripts[slug as keyof typeof transcripts].map((blocks, index) => (
            <div key={index}>
              <p className="meta" role="doc-pagebreak" aria-label={`Page ${index + 1}`}>Page {index + 1}</p>
              {blocks.map((text, i) => {
                if (typeof text !== "string") {
                  return (
                    <div key={i} className="table-scroll" role="region" aria-label={text.caption} tabIndex={0}>
                      <table>
                        <caption>{text.caption}</caption>
                        <thead><tr>{text.headers.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
                        <tbody>{text.rows.map(([label, ...cells]) => (
                          <tr key={label}>
                            <th scope="row">{label}</th>
                            {cells.map((cell, col) => <td key={col}>{cell}</td>)}
                          </tr>
                        ))}</tbody>
                      </table>
                    </div>
                  );
                }
                if (/^\d+\.\d+\. /.test(text)) return <h3 key={i}>{text}</h3>;
                if (/^(ABSTRACT|REFERENCES|ACKNOWLEDGMENTS|[0-9]+\. [A-Z]{3})/.test(text)) {
                  return <h2 key={i}>{text}</h2>;
                }
                return <p key={i}>{text}</p>;
              })}
            </div>
          ))}
        </details>
        <div className="paper-pages">
          {Array.from({ length: pages }, (_, i) => (
            <img key={i} src={`/astronomy/${slug}/${i + 1}.webp`} width="1440" height="1864"
              loading={i === 0 ? "eager" : "lazy"} alt={`Page ${i + 1} of ${pages}`} />
          ))}
        </div>
        <p><a href="/blog">All papers</a></p>
      </article>
    </Site>
  );
}
