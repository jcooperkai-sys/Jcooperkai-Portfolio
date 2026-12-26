import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import { register } from "node:module";
import test from "node:test";

// vinext 1.x's server bundle imports "cloudflare:workers", which only exists inside workerd. The
// worker never touches it on these code paths, so Node gets an empty module in its place.
register(
  "data:text/javascript," +
    encodeURIComponent(`export async function resolve(s, c, next) {
      if (s === "cloudflare:workers") return { url: "data:text/javascript,export const env = {};", shortCircuit: true };
      return next(s, c);
    }`),
);

async function render(url = "http://localhost/", init = {}) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  const headers = new Headers(init.headers);
  if (!headers.has("accept")) headers.set("accept", "text/html");

  return worker.fetch(
    new Request(url, { ...init, headers }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the portfolio", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Cooper Eckert, Software Engineer<\/title>/);
  assert.match(html, /Hi, I(?:'|&#x27;|&#39;)m Cooper Eckert\./);
  assert.match(html, /don(?:'|&#x27;|&#39;)t take that literally/);
  assert.match(html, /astronomy, computer science, software engineering, machine learning and biology\./);
  assert.match(html, /software engineer at(?:<!-- -->)? <a class="accent" href="https:\/\/hyperlapse\.com\/"[^>]*>Hyperlapse<\/a>\./);
  for (const [label, href] of [["Blog", "/blog"], ["Contact", "mailto:jcooperkai@gmail.com"]]) {
    assert.match(html, new RegExp(`href="${href}">${label}<`), `missing nav ${label}`);
  }
  assert.match(html, /href="https:\/\/github\.com\/jcooperkai-sys"[^>]*aria-label="GitHub"/);
  assert.match(html, /href="https:\/\/x\.com\/jcooperkai"[^>]*aria-label="X"/);
  assert.match(html, /href="https:\/\/photos\.jcooperkai\.com\/"[^>]*aria-label="Photography"/);
  assert.match(html, /href="https:\/\/orcid\.org\/0009-0001-5157-6718"[^>]*aria-label="ORCID"/);
  assert.match(html, /aria-label="Cooper Eckert, home"/);
  assert.match(html, /Florida, USA/);
  assert.match(html, /href="\/privacy"/);
  assert.match(html, /href="\/security-policy"/);
  assert.match(html, />jcooperkai@gmail\.com</);
  assert.match(html, /© 2026 Cooper Eckert/);
  const pinned = html.split('<section class="pinned"')[1].split("</section>")[0];
  assert.ok(html.indexOf("Hyperlapse</a>") < html.indexOf('class="pinned"'));
  assert.match(pinned, /href="\/blog">See more<\/a>/);
  assert.equal((pinned.match(/>Astronomy</g) ?? []).length, 4);
  assert.deepEqual([...pinned.matchAll(/href="\/blog\/([^"]+)"/g)].map(m => m[1]),
    ["superintelligence", "lmc-smbh-limits", "weak-gravity", "phaethon"]);
  assert.doesNotMatch(html, /GGUF Token Decoder|HisokaOS|Drone Racing/);
  assert.doesNotMatch(html, /\/api\/github|Ask AI|class="sky|href="\/projects"/);
  assert.doesNotMatch(html, /webbify|Wingwall|Sentinel|San Diego/i);
  assert.match(html, /<meta property="og:image" content="https:\/\/jcooperkai\.com\/assets\/share\.png"/);
  assert.match(html, /<meta name="twitter:image" content="https:\/\/jcooperkai\.com\/assets\/share\.png"/);
  assert.match(html, /rel="icon" href="\/favicon\.ico\?v=3"/);
  assert.match(html, /rel="apple-touch-icon" href="\/assets\/apple-touch-icon\.png"/);
  assert.match(html, /<meta name="twitter:card" content="summary_large_image"/);
  assert.match(html, /<meta name="theme-color" content="#ffffff"/);
  assert.match(html, /<meta name="description" content="Cooper Eckert \(jcooperkai\) is a software engineer at Hyperlapse in Florida, USA\./);
  const ld = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  const person = ld["@graph"].find((node) => node["@type"] === "Person");
  assert.equal(person.name, "Cooper Eckert");
  assert.equal(person.jobTitle, "Software Engineer");
  assert.deepEqual(person.worksFor.map((org) => org.name), ["Hyperlapse"]);
  assert.equal(person.address.addressRegion, "FL");
  assert.match(html, /"@type":"ProfilePage"/);
  assert.doesNotMatch(html, /Buddy|VISITOR COUNTER|AI Lab|Research Papers|\/api\/visits|\/api\/buddy/i);
  assert.doesNotMatch(html, /\[(?:YOUR|PLACE|ADD|REPLACE)\b/i);
  assert.doesNotMatch(html, /—/);
});

test("the blog lists only approved papers in date order with full pages and archive links", async () => {
  const papers = [
    ["superintelligence", "21", 8, "25488559", "2612.extraterrestrial-superintelligence-thermodynamic-latency"],
    ["lmc-smbh-limits", "19", 5, "25416360", "2612.gaia-dynamical-accretion-lmc-black-hole"],
    ["weak-gravity", "13", 5, "25219862", "2612.gaia-wide-binaries-newtonian-gravity"],
    ["phaethon", "13", 3, "25219892", "2612.extreme-emission-line-galaxy-phaethon"],
  ];
  const response = await render("http://localhost/blog");
  assert.equal(response.status, 200);
  const list = (await response.text()).split("<main")[1].split("</main>")[0];
  assert.deepEqual([...list.matchAll(/href="([^"]+)"/g)].map(m => m[1]), papers.map(([slug]) => "/blog/" + slug));
  const assets = new URL("../public/astronomy/", import.meta.url);
  assert.deepEqual((await readdir(assets)).sort(), papers.flatMap(([slug]) => [slug, slug + ".pdf"]).sort());
  for (const [slug, day, pages, zenodo, alpha] of papers) {
    const page = await render("http://localhost/blog/" + slug);
    assert.equal(page.status, 200);
    const html = (await page.text()).split("<article")[1].split("</article>")[0];
    assert.match(html, new RegExp('datetime="2026-12-' + day + '"', 'i'));
    assert.ok(html.includes('href="/astronomy/' + slug + '.pdf"'));
    assert.ok(html.includes('href="https://zenodo.org/records/' + zenodo + '"'));
    assert.ok(html.includes('href="https://www.alphaxiv.org/abs/' + alpha + '"'));
    const transcript = html.split('<details class="transcript">')[1].split("</details>")[0];
    assert.equal((transcript.match(/role="doc-pagebreak"/g) ?? []).length, pages);
    assert.match(transcript, /<h2>ABSTRACT<\/h2>/);
    if (slug === "superintelligence") {
      assert.ok(transcript.includes("D × (2R(T) / c)"));
      assert.match(transcript, /<h3>2\.1\. Gemini/);
      assert.match(transcript, /aria-label="Page 3">Page (?:<!-- -->)?3<\/p>(?:(?!<h2>)[\s\S])*?<h3>2\.2\. GPT/);
      for (const prior of ["Fid.) N(0, 3²)", "Opt.) N(1.5, 2²)", "Pes.) N(−2, 2²)"]) {
        assert.ok(transcript.includes(prior + "</th>"));
      }
    }
    if (slug === "lmc-smbh-limits") {
      assert.match(transcript, /<th scope="row">Gaia EDR3 Center<\/th><td>81.28, −69.78<\/td>/);
      assert.equal((transcript.match(/scope="row"/g) ?? []).length, 6);
    }
    assert.match(transcript, /Figure 1\./);
    assert.equal((html.match(/<img /g) ?? []).length, pages);
    for (let i = 1; i <= pages; i++) {
      const path = slug + "/" + i + ".webp";
      assert.ok(html.includes('src="/astronomy/' + path + '"'));
      await access(new URL(path, assets));
    }
  }
  assert.equal((await render("http://localhost/blog/astronomy")).status, 404);
});

test("every sitemap URL is live, canonical to itself and described on its own terms", async () => {
  const sitemap = await render("https://jcooperkai.com/sitemap.xml");
  assert.equal(sitemap.status, 200);
  assert.match(sitemap.headers.get("content-type") ?? "", /xml/);
  const locs = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const blog = await (await render("https://jcooperkai.com/blog")).text();
  const listed = [...blog.matchAll(/href="(\/blog\/[^"]+)"/g)].map((m) => `https://jcooperkai.com${m[1]}`);
  assert.ok(listed.length > 0);
  assert.deepEqual(locs.filter((loc) => loc.includes("/blog/")), listed);
  for (const path of ["/", "/resume", "/blog"]) assert.ok(locs.includes(`https://jcooperkai.com${path}`), path);
  const titles = new Set();
  const descriptions = new Set();
  for (const loc of locs) {
    const response = await render(loc);
    assert.equal(response.status, 200, loc);
    const html = await response.text();
    const pick = (pattern) => {
      const found = [...html.matchAll(pattern)].map((m) => m[1]);
      assert.equal(found.length, 1, `${loc}: ${pattern}`);
      return found[0];
    };
    assert.equal(new URL(pick(/<link rel="canonical" href="([^"]+)"/g)).href, loc);
    assert.equal(new URL(pick(/<meta property="og:url" content="([^"]+)"/g)).href, loc);
    pick(/<meta property="og:image" content="([^"]+)"/g);
    pick(/<meta name="twitter:image" content="([^"]+)"/g);
    titles.add(pick(/<title>([^<]+)<\/title>/g));
    descriptions.add(pick(/<meta name="description" content="([^"]+)"/g));
    const nodes = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
      .slice(1)
      .flatMap(([, json]) => { const data = JSON.parse(json); return data["@graph"] ?? [data]; });
    assert.ok(nodes.some((node) => node.url === loc), `${loc}: no JSON-LD of its own`);
    assert.doesNotMatch(html, /agentic engineer|head of product|San Diego/i, loc);
  }
  assert.equal(titles.size, locs.length);
  assert.equal(descriptions.size, locs.length);
});

test("www redirects permanently to the bare domain", async () => {
  const response = await render("https://www.jcooperkai.com/blog/phaethon?a=1");
  assert.equal(response.status, 301);
  assert.equal(response.headers.get("location"), "https://jcooperkai.com/blog/phaethon?a=1");
});

test("there is no projects page", async () => {
  for (const path of ["/projects", "/projects/hisokaos"]) {
    const response = await render(`http://localhost${path}`);
    assert.equal(response.status, 404, path);
  }
});

test("all authored local assets and downloadable files exist", async () => {
  const [page, seo, css] = await Promise.all([
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/seo.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);
  const references = new Set(
    [...`${page}\n${seo}\n${css}`.matchAll(/["'(](\/(?:assets|downloads)\/[^"'()]+)["')]/g)].map(
      (match) => match[1],
    ),
  );

  assert.ok(references.size >= 6, "expected a complete set of local artifacts");
  for (const file of ["share.png", "og.png", "apple-touch-icon.png", "icon.svg", "icon-512.png", "jc-avatar.png"]) {
    await access(new URL(`../public/assets/${file}`, import.meta.url));
  }
  const ico = await readFile(new URL("../public/favicon.ico", import.meta.url));
  assert.ok(ico.length > 2000 && ico.readUInt16LE(4) >= 3, "favicon.ico should carry several sizes of the current logo");
  await Promise.all(
    [...references].map((path) =>
      access(new URL(`../public${path}`, import.meta.url)),
    ),
  );

  const zip = await readFile(
    new URL("../public/downloads/selected-work.zip", import.meta.url),
  );
  assert.equal(zip.subarray(0, 2).toString("ascii"), "PK");
});

test("interactive controls retain accessible names and safe external links", async () => {
  const site = await readFile(new URL("../app/site.tsx", import.meta.url), "utf8");
  const pages = await Promise.all(
    ["../app/page.tsx", "../app/blog/page.tsx"].map((p) => readFile(new URL(p, import.meta.url), "utf8")),
  );
  assert.match(site, /rel="me noopener noreferrer"/);
  for (const label of ["GitHub", "X", "ORCID", "Photography"]) assert.match(site, new RegExp(`aria-label="${label}"`));
  assert.match(site, /className="skip" href="#main"/);
  for (const source of [site, ...pages]) {
    assert.doesNotMatch(source, /dangerouslySetInnerHTML|\beval\s*\(|href=\S*javascript:/i);
    for (const anchor of source.matchAll(/<a [^>]*href="https?:[^"]*"[^>]*>/g)) {
      assert.match(anchor[0], /rel="[^"]*noopener noreferrer"/, anchor[0]);
    }
  }
});

test("production responses include defensive browser headers", async () => {
  const response = await render("https://portfolio.example/");
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.equal(response.headers.get("x-frame-options"), "DENY");
  assert.equal(
    response.headers.get("referrer-policy"),
    "strict-origin-when-cross-origin",
  );
  const csp = response.headers.get("content-security-policy") ?? "";
  assert.match(csp, /default-src 'self'/);
  assert.match(csp, /frame-ancestors 'none'/);
  assert.match(csp, /object-src 'none'/);
  assert.match(csp, /worker-src 'none'/);
  assert.match(csp, /upgrade-insecure-requests/);
  assert.equal(
    response.headers.get("strict-transport-security"),
    "max-age=63072000; includeSubDomains",
  );
  assert.equal(response.headers.get("cross-origin-opener-policy"), "same-origin");
  assert.equal(
    response.headers.get("cross-origin-resource-policy"),
    "same-origin",
  );
  assert.equal(response.headers.get("x-powered-by"), null);
  assert.equal(response.headers.get("server"), null);
});

test("worker closes unused and unsafe request surfaces", async () => {
  for (const method of ["POST", "PUT", "PATCH", "DELETE", "OPTIONS"]) {
    const response = await render("https://portfolio.example/", { method });
    assert.equal(response.status, 405, `${method} should be rejected`);
    assert.equal(response.headers.get("allow"), "GET, HEAD");
    assert.equal(response.headers.get("cache-control"), "no-store");
  }

  const head = await render("https://portfolio.example/", { method: "HEAD" });
  assert.equal(head.status, 200);
  assert.equal((await head.arrayBuffer()).byteLength, 0);

  for (const route of ["/_vinext/image", "/_next/image"]) {
    const imageProxy = await render(
      `https://portfolio.example${route}?url=http://169.254.169.254/latest/meta-data/`,
    );
    assert.equal(imageProxy.status, 404);
  }

  const sourcePath = await render("https://portfolio.example/.openai/hosting.json");
  assert.equal(sourcePath.status, 404);

  const encodedSourcePath = await render(
    "https://portfolio.example/app%2Fpage.tsx",
  );
  assert.equal(encodedSourcePath.status, 404);

  const malformedPath = await render("https://portfolio.example/%E0%A4%A");
  assert.equal(malformedPath.status, 400);

  const injection = await render(
    "https://portfolio.example/?q=%3C%2Fscript%3E%3Cscript%3Ealert(1)%3C%2Fscript%3E",
  );
  assert.equal(injection.status, 200);
  assert.doesNotMatch(
    await injection.text(),
    /<\/script><script>alert\(1\)<\/script>/i,
  );

  // The old site's Buddy, image-generation and visit-counter routes are gone.
  for (const route of ["/api/buddy", "/api/imagegen/start?prompt=x", "/api/imagegen/progress?job_id=" + "a".repeat(32), "/api/visits"]) {
    const gone = await render(`https://portfolio.example${route}`);
    assert.equal(gone.status, 404, `${route} should not exist`);
  }
  const buddyPost = await render("https://portfolio.example/api/buddy", { method: "POST", body: "{}" });
  assert.equal(buddyPost.status, 405);

  const longUri = await render(
    `https://portfolio.example/?q=${"a".repeat(4_100)}`,
  );
  assert.equal(longUri.status, 414);
});

test("build metadata and release tree are safe to upload", async () => {
  const [sourceHosting, builtHosting, assetsIgnore, profileFiles] =
    await Promise.all([
      readFile(new URL("../.openai/hosting.json", import.meta.url), "utf8"),
      readFile(new URL("../dist/.openai/hosting.json", import.meta.url), "utf8"),
      readFile(new URL("../dist/client/.assetsignore", import.meta.url), "utf8"),
      readdir(new URL("../dist/client/assets/profile/", import.meta.url)),
    ]);

  assert.deepEqual(JSON.parse(builtHosting), JSON.parse(sourceHosting));
  assert.match(assetsIgnore, /^\.vite\/$/m);
  assert.deepEqual(profileFiles, ["rocket-pixel.png"]);

  const tree = await readdir(new URL("../dist/client/", import.meta.url), {
    recursive: true,
  });
  assert.equal(tree.some((path) => path.endsWith(".map")), false);
  assert.equal(
    tree.some((path) =>
      /(?:^|[/_-])(?:face|voxel|minecraft|age-\d+)(?:[/_.-]|$)/i.test(path),
    ),
    false,
  );

  const textFiles = tree.filter((path) =>
    /\.(?:css|html|js|json|txt|xml)$/i.test(path),
  );
  for (const path of textFiles) {
    const contents = await readFile(
      new URL(`../dist/client/${path}`, import.meta.url),
      "utf8",
    );
    assert.doesNotMatch(contents, /\/Users\/|art_v1_|-----BEGIN [A-Z ]+PRIVATE KEY-----/);
  }
});

test("privacy and responsible-disclosure files are present", async () => {
  const [privacy, security, robots] = await Promise.all([
    readFile(new URL("../public/privacy.txt", import.meta.url), "utf8"),
    readFile(
      new URL("../public/.well-known/security.txt", import.meta.url),
      "utf8",
    ),
    readFile(new URL("../public/robots.txt", import.meta.url), "utf8"),
  ]);

  assert.match(privacy, /no requests to any third party/i);
  assert.doesNotMatch(privacy, /Buddy|visitor counter is decorative|digest/i);
  assert.match(security, /^Expires: \d{4}-\d{2}-\d{2}T/m);
  assert.ok(new Date(security.match(/^Expires: (.+)$/m)[1]) > new Date(), "security.txt has expired");
  assert.match(security, /^Policy: https:\/\/jcooperkai\.com\/security-policy\.txt$/m);
  assert.match(security, /Contact: mailto:jcooperkai@gmail\.com/);
  assert.match(robots, /Sitemap: https:\/\/jcooperkai\.com\/sitemap\.xml/);
});

/** Like render(), but with a caller-supplied env so bindings can be exercised. */
async function renderWithEnv(url, env, init = {}) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${Math.random()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(new Request(url, init), env, {
    waitUntil() {},
    passThroughOnException() {},
  });
}

test("papers are served for reading, not downloading", async () => {
  // A PDF served with the extension in the URL is retyped as application/octet-stream by the
  // hosting layer, and nosniff then forces a download. The extensionless route exists so the
  // Content-Type set by the Worker survives and the browser opens the file in a tab.
  const pdf = Uint8Array.from([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x34]);
  const requested = [];
  const env = {
    ASSETS: {
      fetch: async (request) => {
        requested.push(new URL(request.url).pathname);
        return new Response(pdf, { status: 200 });
      },
    },
  };

  const paper = await renderWithEnv("https://portfolio.example/api/paper/002", env);
  assert.equal(paper.status, 200);
  assert.equal(paper.headers.get("content-type"), "application/pdf");
  assert.equal(paper.headers.get("content-disposition"), "inline");
  assert.deepEqual(requested, ["/papers/002.pdf"]);
  // The body must actually arrive: streaming the sub-request through produced zero bytes.
  assert.equal((await paper.arrayBuffer()).byteLength, pdf.byteLength);

  // Only the three published papers resolve, and the id cannot be used to reach other assets.
  for (const path of ["/api/paper/9", "/api/paper/abc", "/api/paper/../worker/index.ts"]) {
    const rejected = await renderWithEnv(`https://portfolio.example${path}`, env);
    assert.notEqual(rejected.status, 200);
  }
});

test("read-back routes are rate limited by the edge binding", async () => {
  // The limiter must be a binding, not a counter in the Worker: isolates do not share memory.
  const seenKeys = [];
  const env = {
    ASSETS: { fetch: async () => new Response("x", { status: 200 }) },
    ASSET_LIMIT: { limit: async ({ key }) => { seenKeys.push(key); return { success: false }; } },
  };
  const paper = await renderWithEnv("https://portfolio.example/api/paper/001", env, {
    headers: { "CF-Connecting-IP": "203.0.113.7", "X-Forwarded-For": "198.51.100.1" },
  });
  assert.equal(paper.status, 429);
  assert.equal(paper.headers.get("retry-after"), "60");
  // Keyed on the edge-set client address, never on a client-supplied forwarding header.
  assert.deepEqual(seenKeys, ["203.0.113.7"]);

  // Absent binding (local preview) must fail open rather than take the route down.
  const open = await renderWithEnv("https://portfolio.example/api/paper/001", { ASSETS: env.ASSETS });
  assert.equal(open.status, 200);
});

test("HEAD is answered without doing the route's work", async () => {
  // HEAD is legal here and monitors use it, but the HTTP layer discards the body, so any work
  // spent building one is wasted. Before this, HEAD /api/paper/001 buffered 196 KB per request.
  let assetReads = 0;
  const env = {
    ASSETS: {
      fetch: async () => {
        assetReads += 1;
        return new Response(new Uint8Array(4096), { status: 200 });
      },
    },
  };

  const paper = await renderWithEnv("https://portfolio.example/api/paper/001", env, { method: "HEAD" });
  assert.equal(paper.status, 200);
  assert.equal(paper.headers.get("content-type"), "application/pdf");
  assert.equal((await paper.arrayBuffer()).byteLength, 0);
  assert.equal(assetReads, 0, "HEAD must not read the asset");

  // HEAD must agree with GET about what exists, or a monitor reports a paper as present that GET
  // returns 404 for.
  for (const path of ["/api/paper/999", "/api/experiment/nope"]) {
    const get = await renderWithEnv(`https://portfolio.example${path}`, env);
    const head = await renderWithEnv(`https://portfolio.example${path}`, env, { method: "HEAD" });
    assert.equal(get.status, 404);
    assert.equal(head.status, get.status, `${path}: HEAD and GET disagree`);
  }
});

test("the generated deploy config declares each binding exactly once", async () => {
  // Bindings are declared in wrangler.jsonc; vite.config.ts must not repeat them. When both files
  // listed them, every rate limiter appeared twice in the generated config. This asserts on the
  // build output rather than either source, so drift between the two is caught wherever it starts.
  const generated = JSON.parse(
    await readFile(new URL("../dist/server/wrangler.json", import.meta.url), "utf8"),
  );

  for (const field of ["ratelimits", "kv_namespaces", "d1_databases", "r2_buckets"]) {
    const names = (generated[field] ?? []).map((b) => b.name ?? b.binding);
    assert.deepEqual(
      names,
      [...new Set(names)],
      `${field} contains a duplicate binding: ${names.join(", ")}`,
    );
  }

  // The limiters the worker consults must actually be present, or production silently has no
  // limits — the exact failure that shipped once already.
  const limiters = (generated.ratelimits ?? []).map((b) => b.name);
  assert.deepEqual(limiters, ["ASSET_LIMIT"], "only the read-back limiter should be bound");
  assert.equal((generated.kv_namespaces ?? []).length, 0, "the visit counter's KV store is retired");

  // The worker name is also the first label of its workers.dev hostname, so renaming it changes the
  // public URL. Pinned here so a rename is a deliberate edit rather than a surprise.
  assert.equal(generated.name, "www");
});

test("llms.txt files describe the current site", async () => {
  const [brief, full] = await Promise.all([
    readFile(new URL("../public/llms.txt", import.meta.url), "utf8"),
    readFile(new URL("../public/llms-full.txt", import.meta.url), "utf8"),
  ]);
  for (const [name, text] of [["llms.txt", brief], ["llms-full.txt", full]]) {
    assert.match(text, /jcooperkai/, `${name}: missing the handle`);
    assert.match(text, /software engineer at Hyperlapse/, `${name}: missing the role`);
    for (const project of ["Hyperlapse", "photos.jcooperkai.com"]) {
      assert.ok(text.includes(project), `${name}: missing ${project}`);
    }
    assert.doesNotMatch(text, /Buddy|AI Lab|visitor|—/, `${name}: carries retired content or an em dash`);
  }
  assert.ok(full.length > brief.length, "llms-full.txt should carry more than llms.txt");

  // robots.txt should point at them, or nothing will find them.
  const robots = await readFile(new URL("../public/robots.txt", import.meta.url), "utf8");
  assert.match(robots, /llms\.txt/);
  assert.match(robots, /llms-full\.txt/);
});

test("favicons have transparent corners so browsers don't add a light plate behind them", async () => {
  const { default: sharp } = await import("sharp");
  for (const size of [48, 96, 192]) {
    const { data, info } = await sharp(new URL(`../public/assets/favicon-${size}.png`, import.meta.url).pathname)
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    assert.equal(info.width, size);
    for (const [x, y] of [[0, 0], [size - 1, 0], [0, size - 1], [size - 1, size - 1]]) {
      assert.equal(data[(y * size + x) * 4 + 3], 0, `favicon-${size}.png corner (${x},${y}) is not transparent`);
    }
  }
});

function contributionsFixture(counts) {
  const start = Date.UTC(2025, 10, 16);
  let cells = "";
  let tips = "";
  counts.forEach((count, i) => {
    const date = new Date(start + i * 86_400_000).toISOString().slice(0, 10);
    const level = count === 0 ? 0 : Math.min(4, count);
    cells += `<td tabindex="0" data-ix="${i}" style="width: 10px" data-date="${date}" id="day-${i}" data-level="${level}" role="gridcell" class="ContributionCalendar-day"></td>`;
    tips += `<tool-tip id="tip-${i}" for="day-${i}" popover="manual" class="sr-only">${count === 0 ? "No contributions" : `${count} contribution${count === 1 ? "" : "s"}`} on a day.</tool-tip>`;
  });
  return `<table><tbody><tr>${cells}</tr></tbody></table>${tips}`;
}

test("the GitHub activity route reads the public calendar and survives upstream failure", async (t) => {
  const counts = Array.from({ length: 364 }, () => 0);
  counts[10] = 2;
  counts[11] = 5;
  counts[12] = 1;
  counts[200] = 9;
  counts[362] = 3;
  counts[363] = 0;

  const realFetch = globalThis.fetch;
  const upstream = [];
  let mode = "down";
  globalThis.fetch = async (input, init) => {
    upstream.push({ url: String(input), redirect: init?.redirect });
    if (mode === "down") throw new Error("connect failed");
    if (mode === "garbage") return new Response("<html>signed out</html>", { status: 200 });
    return new Response(contributionsFixture(counts), { status: 200 });
  };
  t.after(() => {
    globalThis.fetch = realFetch;
  });
  t.mock.timers.enable({ apis: ["Date"], now: Date.UTC(2026, 10, 16, 12) });

  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `github-${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  const call = (env = {}, init = {}) =>
    worker.fetch(new Request("https://portfolio.example/api/github?user=someone-else", init), env, {
      waitUntil() {},
      passThroughOnException() {},
    });

  const down = await call();
  assert.equal(down.status, 502);
  assert.equal(down.headers.get("cache-control"), "no-store");
  assert.deepEqual(await down.json(), { error: "github_unavailable" });

  mode = "garbage";
  assert.equal((await call()).status, 502, "a page with no calendar is a failure, not an empty year");

  mode = "up";
  const ok = await call();
  assert.equal(ok.status, 200);
  assert.match(ok.headers.get("content-type") ?? "", /^application\/json/);
  assert.equal(ok.headers.get("cache-control"), "public, max-age=60, stale-while-revalidate=600");
  assert.equal(ok.headers.get("x-content-type-options"), "nosniff");
  const body = await ok.json();
  assert.equal(body.user, "jcooperkai-sys");
  assert.equal(body.total, 20);
  assert.equal(body.activeDays, 5);
  assert.deepEqual(body.bestDay, { date: "2026-06-04", count: 9 });
  assert.equal(body.longestStreak, 3);
  assert.equal(body.currentStreak, 1);
  assert.equal(body.days.length, 364);
  assert.deepEqual(body.days[11], ["2025-11-27", 5, 4]);
  assert.equal(body.stale, false);

  // The upstream address is fixed: nothing in the request can point it elsewhere, and redirects are not followed.
  assert.ok(upstream.every((u) => u.url === "https://github.com/users/jcooperkai-sys/contributions"));
  assert.ok(upstream.every((u) => u.redirect === "manual"));

  const before = upstream.length;
  mode = "down";
  const cached = await call();
  assert.equal(cached.status, 200);
  assert.equal(upstream.length, before, "a fresh copy is served without asking GitHub again");

  t.mock.timers.tick(121_000);
  const stale = await call();
  assert.equal(stale.status, 200);
  assert.equal(upstream.length, before + 1);
  assert.equal(stale.headers.get("cache-control"), "no-store");
  assert.equal((await stale.json()).stale, true);

  const limited = await call({ ASSET_LIMIT: { limit: async () => ({ success: false }) } });
  assert.equal(limited.status, 429);

  const head = await call({}, { method: "HEAD" });
  assert.equal(head.status, 200);
  assert.equal((await head.arrayBuffer()).byteLength, 0);
  assert.equal(upstream.length, before + 1, "HEAD must not call GitHub");

  const post = await call({}, { method: "POST" });
  assert.equal(post.status, 405);
});

test("policy and resume pages render as pages", async () => {
  for (const [path, heading] of [
    ["/privacy", "Privacy and local files"],
    ["/security-policy", "Responsible disclosure"],
    ["/resume", "Cooper Eckert"],
  ]) {
    const response = await render(`http://localhost${path}`);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.ok(html.includes(heading), `${path}: missing ${heading}`);
    assert.match(html, /href="\/"/, `${path}: no way back home`);
  }
  await access(new URL("../public/assets/Cooper-Eckert-Resume.pdf", import.meta.url));
});

test("video is allowed only from this site", async () => {
  const response = await render("https://jcooperkai.com/");
  assert.match(response.headers.get("content-security-policy") ?? "", /media-src 'self'/);
});

test("files from earlier versions of the site are kept out of search indexes", async () => {
  const env = { ASSETS: { fetch: async () => new Response("x", { status: 200 }) } };
  for (const path of ["/api/paper/001", "/api/experiment/results"]) {
    const response = await renderWithEnv(`https://jcooperkai.com${path}`, env);
    assert.equal(response.headers.get("x-robots-tag"), "noindex, noarchive, noimageindex", path);
  }
  const home = await render("https://jcooperkai.com/");
  assert.equal(home.headers.get("x-robots-tag"), null, "the current page must stay indexable");
  const mirror = await render("https://www.jcooperkai.workers.dev/");
  assert.equal(mirror.headers.get("x-robots-tag"), "noindex, noarchive, noimageindex", "the workers.dev mirror must not compete with the real domain");

  const headers = await readFile(new URL("../public/_headers", import.meta.url), "utf8");
  for (const path of ["/downloads/*", "/papers/*", "/assets/buttons/*", "/assets/profile/*", "/assets/gallery/*", "/assets/projects/*"]) {
    assert.match(headers, new RegExp(`^${path.replace(/[/*]/g, "\\$&")}\\n  X-Robots-Tag: noindex`, "m"), path);
  }
});
