import { PageJsonLd, pageMetadata } from "../seo";
import { Site } from "../site";
import { paperDate, papers } from "./papers";

export const metadata = pageMetadata({
  title: "Blog, Cooper Eckert",
  description: "Astronomy papers by Cooper Eckert on wide binary stars, the Large Magellanic Cloud, Roman Space Telescope images and extraterrestrial superintelligence.",
  path: "/blog",
});

export default function Blog() {
  return (
    <Site>
      <PageJsonLd type="CollectionPage" name="Blog, Cooper Eckert" path="/blog" />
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
