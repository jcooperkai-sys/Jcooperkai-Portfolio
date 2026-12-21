import type { Metadata } from "next";
import { Site } from "../site";
import { projects } from "./data";

export const metadata: Metadata = { title: "Projects, Cooper Eckert", alternates: { canonical: "/projects" } };

export default function Projects() {
  return (
    <Site>
      <h1>Projects</h1>
      <ul className="cards">
        {projects.map((p) => (
          <li key={p.slug}>
            <a className="card" href={`/projects/${p.slug}`}>
              <img
                className={p.cover.contain ? "cover cover-contain" : "cover"}
                src={p.cover.src}
                width={p.cover.width}
                height={p.cover.height}
                alt=""
                decoding="async"
              />
              <span className="card-name">{p.name}</span>
              <span className="card-short">{p.short}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="more">
        More on <a href="https://github.com/jcooperkai-sys?tab=repositories" rel="noopener noreferrer">GitHub</a>.
      </p>
    </Site>
  );
}
