import { papers } from "./blog/papers";
import { Site } from "./site";

export default function Home() {
  return (
    <Site>
      <div className="prose home">
        <h1>Hi, I&apos;m Cooper Eckert.</h1>
        <p>
          I believe people using AI should be able to do whatever they want (don&apos;t take that literally). I work on
          all kinds of things: astronomy, computer science, software engineering, machine learning and biology.
        </p>
        <p>
          I&apos;m currently a software engineer at{" "}
          <a className="accent" href="https://hyperlapse.com/" rel="noopener noreferrer">Hyperlapse</a>.
        </p>
      </div>
      <section className="pinned" aria-labelledby="pinned-heading">
        <div className="pinned-heading">
          <h2 id="pinned-heading">Pinned posts</h2>
          <a className="accent" href="/blog">See more</a>
        </div>
        <ul className="pinned-grid">
          {papers.filter((paper) => paper.pinnedTitle).map(({ slug, pinnedTitle, field }) => (
            <li key={slug}>
              <a href={`/blog/${slug}`}>
                <span className="meta">{field}</span>
                <span>{pinnedTitle}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </Site>
  );
}
