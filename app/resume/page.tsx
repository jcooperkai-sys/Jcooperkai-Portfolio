import { PageJsonLd, pageMetadata } from "../seo";
import { Site } from "../site";

export const metadata = pageMetadata({
  title: "Resume, Cooper Eckert, Software Engineer",
  description: "Resume of Cooper Eckert, software engineer at Hyperlapse in Florida, USA: experience, machine learning and systems projects, and technical skills.",
  path: "/resume",
});

const experience = [
  {
    company: "Hyperlapse",
    role: "Software Engineer",
    when: "Current",
    where: "hyperlapse.com",
    points: [
      "Build and run a stock-footage marketplace: the site, the backend and operations in one repository.",
      "Built the seller upload flow, catalog search, credits, payouts ledger and the legal and release steps contributors go through.",
      "Run a pull-request-only release process where a change ships only after tests, security checks and an independent review pass.",
      "Keep every rate limit and abuse control in one central policy module, with backups, alerts and a rehearsed staging-to-production cutover.",
    ],
  },
];

const projects = [
  { name: "Perimeter Net", stack: "C++17, LibTorch, ncnn, PPO", text: "Home security vision system for a small mini PC and a PTZ camera. It detects and tracks people, vehicles and animals, zooms in to verify before alerting, and patrols like a guard. Training, export and runtime are all C++." },
  { name: "Autonomous Drone Racing Policy", stack: "Python, PyTorch, PPO, PyBullet", text: "A neural policy that races a drone through gates. A PPO teacher trains an onboard student that flies from a 64×48 depth image and noisy IMU state, with an analytic gap-centering module for tight openings. It commands thrust and body rates at 100 Hz." },
  { name: "Drone Racing Gym", stack: "Python, PyTorch, PyBullet", text: "A GPU-vectorised quadrotor gate-racing simulator that runs thousands of drones in parallel at 400 Hz, with a PyBullet validation backend and an FPV and chase-camera renderer." },
  { name: "Rule-Based Motion Planner (RBMP)", stack: "Python, SUMO, OpenStreetMap", text: "Deterministic driving planner on real United States road geometry. It obeys a traffic-law rulebook with an explicit precedence order and ships with the benchmarks that measure it." },
  { name: "Scan Quality Map", stack: "Python, OME-Zarr", text: "Maps where Herculaneum scroll CT scans can still separate the papyrus layers and where haze hides them, with an atlas of all 22 First Letters scrolls. Built for the Vesuvius Challenge." },
  { name: "HisokaOS", stack: "C, x86 assembly, QEMU", text: "A 32-bit x86 operating system from scratch: its own kernel, paging, PCI, an RTL8139 network driver, a RAM filesystem and an interactive shell." },
  { name: "GGUF Token Decoder", stack: "Python", text: "Turns a local GGUF model's raw token IDs back into text using only the model file, with no ML framework." },
];

const skills = [
  { area: "LLMs and agents", items: "Claude Code, Codex, Cursor, Grok Bot, ChatGPT, Gemini, Perplexity, T3 Code, OpenCode, Kimi, Manus, multi-agent workflows, tool calling, local models with Ollama and GGUF, retrieval and long-term memory" },
  { area: "Machine learning", items: "PyTorch and LibTorch, object detection and segmentation, reinforcement learning (PPO), latent diffusion, Gaussian splatting, path prediction" },
  { area: "MLOps", items: "Single-GPU training on rented hardware, budget guards, checkpoint sync and verification, ncnn export, on-device inference on small PCs" },
  { area: "Web backend", items: "Python services, Cloudflare Workers, PostgreSQL, SQLite, Stripe billing, rate limiting, webhooks" },
  { area: "Full stack", items: "TypeScript, React, Next.js, accessible responsive interfaces, Electron desktop apps" },
  { area: "Infrastructure", items: "Linux servers, Caddy, systemd, Tailscale, Cloudflare, backups and restore drills, alerting, CI gates" },
  { area: "Data", items: "Crash-safe storage engines, B+tree indexes, SQL parsing and planning, OME-Zarr volumes, OpenStreetMap road data" },
  { area: "Languages", items: "Python, C++, C, TypeScript, JavaScript, Rust, C#, Swift, Luau, GDScript, SQL, Bash, PowerShell, x86 assembly" },
];

export default function Resume() {
  return (
    <Site>
      <PageJsonLd name="Resume, Cooper Eckert" path="/resume" />
      <div className="resume-bar">
        <h1>Resume</h1>
        <p><a href="/assets/Cooper-Eckert-Resume.pdf" download>Download PDF</a></p>
      </div>
      <article className="paper">
        <header>
          <p className="paper-name">Cooper Eckert</p>
          <p className="paper-contact">
            Florida, USA · <a href="mailto:jcooperkai@gmail.com">jcooperkai@gmail.com</a> ·{" "}
            <a href="https://jcooperkai.com/">jcooperkai.com</a> ·{" "}
            <a href="https://github.com/jcooperkai-sys">github.com/jcooperkai-sys</a> ·{" "}
            <a href="https://x.com/jcooperkai">x.com/jcooperkai</a>
          </p>
        </header>

        <section>
          <h2>Summary</h2>
          <p>
            Software engineer at Hyperlapse. Working with AI since 2022. I build and run production software, and I
            build systems from scratch: vision models, driving planners, an operating system and a database engine.
          </p>
        </section>

        <section>
          <h2>Experience</h2>
          {experience.map((job) => (
            <div className="paper-item" key={job.company}>
              <p className="paper-line">
                <strong>{job.role}</strong>
                <span>{job.when}</span>
              </p>
              <p className="paper-line paper-sub">
                <span>{job.company}</span>
                <span>{job.where}</span>
              </p>
              <ul>
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section>
          <h2>Projects</h2>
          {projects.map((project) => (
            <div className="paper-item" key={project.name}>
              <p className="paper-line">
                <strong>{project.name}</strong>
                <span>{project.stack}</span>
              </p>
              <p>{project.text}</p>
            </div>
          ))}
        </section>

        <section>
          <h2>Technical skills</h2>
          <dl className="paper-skills">
            {skills.map((skill) => (
              <div key={skill.area}>
                <dt>{skill.area}</dt>
                <dd>{skill.items}</dd>
              </div>
            ))}
          </dl>
        </section>
      </article>
    </Site>
  );
}
