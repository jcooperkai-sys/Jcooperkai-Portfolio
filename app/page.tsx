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
    </Site>
  );
}
