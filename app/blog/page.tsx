import type { Metadata } from "next";
import { Site } from "../site";
import { paperDate, papers } from "./papers";

export const metadata: Metadata = { title: "Blog, Cooper Eckert", alternates: { canonical: "/blog" } };

export default function Blog() {
  return (
    <Site>
      <div className="prose">
        <h1>Blog</h1>
        <ul className="prose">
          {papers.map(({ slug, title, date }) => (
            <li key={slug}>
              <a className="accent" href={`/blog/${slug}`}>{title}</a>
              <p className="meta"><time dateTime={date}>{paperDate.format(new Date(date))}</time></p>
            </li>
          ))}
        </ul>
      </div>
    </Site>
  );
}
