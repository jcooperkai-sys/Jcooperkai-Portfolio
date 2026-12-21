import type { Metadata } from "next";
import { Site } from "../site";

export const metadata: Metadata = { title: "Projects, Cooper Eckert", alternates: { canonical: "/projects" } };

export default function Projects() {
  return (
    <Site>
      <div className="prose">
        <h1>Projects</h1>
        <p>Nothing here yet.</p>
      </div>
    </Site>
  );
}
