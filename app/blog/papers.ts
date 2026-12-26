export const papers = [
  {
    slug: "superintelligence",
    pinnedTitle: "Models of extraterrestrial superintelligence",
    field: "Astronomy",
    title: "Comparative Multi-Agent Theoretical Synthesis on Extraterrestrial Superintelligence",
    subtitle: "Thermodynamic–Latency Tradeoffs, Observational Null Bounds, and Epistemic Convergence Across Gemini 4 Neon, GPT 6.3 Astra, and Claude Opus 5.5",
    date: "2026-12-21",
    updated: "2026-12-26",
    description: "A comparison of how three frontier AI models, given the same open-ended prompt, theorize about extraterrestrial superintelligence and test the ideas against data.",
    pages: 8,
    zenodo: "25488559",
    alphaXiv: "2612.extraterrestrial-superintelligence-thermodynamic-latency",
  },
  {
    slug: "lmc-smbh-limits",
    pinnedTitle: "Black hole mass limits in the Large Magellanic Cloud",
    field: "Astronomy",
    title: "Direct Gaia DR4 Dynamical and Multi-Wavelength Accretion Upper Limits on a Central Supermassive Black Hole in the Large Magellanic Cloud",
    date: "2026-12-19",
    updated: "2026-12-26",
    description: "Upper limits on the mass and activity of a central black hole in the Large Magellanic Cloud, from Gaia DR4 star motions plus X-ray and radio catalogs.",
    pages: 5,
    zenodo: "25416360",
    alphaXiv: "2612.gaia-dynamical-accretion-lmc-black-hole",
  },
  {
    slug: "weak-gravity",
    pinnedTitle: "Testing Newtonian gravity with wide binary stars",
    field: "Astronomy",
    title: "Wide Binary Stars in Gaia DR4 Follow Newtonian Gravity Down to About a Tenth of the MOND Acceleration Scale",
    date: "2026-12-13",
    updated: "2026-12-26",
    description: "A test of Newtonian gravity against MOND using the relative motions of 15,083 wide binary pairs in Gaia Data Release 4.",
    pages: 5,
    zenodo: "25219862",
    alphaXiv: "2612.gaia-wide-binaries-newtonian-gravity",
  },
  {
    slug: "phaethon",
    pinnedTitle: "Phaethon, an emission-line galaxy candidate in Roman images",
    field: "Astronomy",
    title: "An Extreme Emission-line Galaxy Candidate at z ≈ 1.6 in Roman Commissioning Images",
    date: "2026-12-13",
    updated: "2026-12-26",
    description: "Phaethon is a compact source in Roman Space Telescope commissioning images whose colors fit an extreme emission-line galaxy at a redshift of about 1.6.",
    pages: 3,
    zenodo: "25219892",
    alphaXiv: "2612.extreme-emission-line-galaxy-phaethon",
  },
];

export const paperDate = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });

export function fullTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return subtitle ? `${title}: ${subtitle}` : title;
}
