import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Site } from "../../site";
import { findProject, projects } from "../data";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = findProject((await params).slug);
  if (!project) return {};
  return {
    title: `${project.name}, Cooper Eckert`,
    description: project.short,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function ProjectPage({ params }: Params) {
  const project = findProject((await params).slug);
  if (!project) notFound();
  const videos = project.media.filter((m) => m.kind === "video");
  const images = project.media.filter((m) => m.kind === "image");

  return (
    <Site>
      <p className="back"><a href="/projects">All projects</a></p>
      <article className="prose">
        <h1>{project.name}</h1>
        <p className="meta">{project.meta}</p>
        {project.about.map((text) => (
          <p key={text}>{text}</p>
        ))}
        {project.source && (
          <p>
            <a className="accent" href={project.source} rel="noopener noreferrer">Source on GitHub</a>
          </p>
        )}
      </article>
      {videos.length > 0 && (
        <section className="media" aria-label="Videos">
          {videos.map((m) => (
            <figure key={m.full}>
              <video
                src={m.full}
                poster={m.thumb.replace("-thumb.webp", ".webp")}
                width={m.width}
                height={m.height}
                controls
                muted
                playsInline
                preload="none"
                aria-label={m.alt}
              />
              <figcaption>{m.title}</figcaption>
            </figure>
          ))}
        </section>
      )}
      {images.length > 0 && (
        <section className={project.captions ? "media" : "media media-grid"} aria-label="Images">
          {images.map((m) => (
            <figure key={m.full}>
              <a href={m.full}>
                <img src={m.thumb} width={m.width} height={m.height} alt={m.alt} decoding="async" loading="lazy" />
              </a>
              {project.captions && <figcaption>{m.title}</figcaption>}
            </figure>
          ))}
        </section>
      )}
    </Site>
  );
}
