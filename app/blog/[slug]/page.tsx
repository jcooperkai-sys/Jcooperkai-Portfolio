import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Site } from "../../site";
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
