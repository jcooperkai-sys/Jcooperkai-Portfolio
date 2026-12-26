import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Site } from "../../site";
import transcripts from "../transcripts.json";
import { paperDate, papers } from "../papers";

type Props = { params: Promise<{ slug: string }> };

async function getPaper({ params }: Props) {
  const { slug } = await params;
  return papers.find((paper) => paper.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { title, slug } = await getPaper(props);
  const url = `/blog/${slug}`;
  return { title, alternates: { canonical: url }, openGraph: { title, url }, twitter: { title } };
}

export default async function Paper(props: Props) {
  const { slug, title, date, pages, zenodo, alphaXiv } = await getPaper(props);
  const pdf = `/astronomy/${slug}.pdf`;
  return (
    <Site>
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
