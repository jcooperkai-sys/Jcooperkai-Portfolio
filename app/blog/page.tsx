import type { Metadata } from "next";
import { Site } from "../site";

export const metadata: Metadata = { title: "Blog, Cooper Eckert", alternates: { canonical: "/blog" } };

export default function Blog() {
  return (
    <Site>
      <div className="prose">
        <h1>Blog</h1>
        <p>Nothing here yet.</p>
      </div>
    </Site>
  );
}
