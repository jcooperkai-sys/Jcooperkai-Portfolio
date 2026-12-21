export type Media = { kind: "image" | "video"; thumb: string; full: string; width: number; height: number; title: string; alt: string };

export type Project = {
  slug: string;
  name: string;
  short: string;
  about: string[];
  meta: string;
  cover: { src: string; width: number; height: number; contain?: boolean };
  source?: string;
  media: Media[];
  captions: boolean;
};

export const projects: Project[] = [
  {
    slug: "gguf-token-decoder",
    name: "GGUF Token Decoder",
    short: "Decodes a GGUF model's token IDs using only the model file.",
    about: [
      "Turns a local GGUF model's raw token IDs back into text using only the model file, with no ML framework.",
    ],
    meta: "Python · MIT",
    cover: { src: "/assets/projects/gguf-token-decoder.png", width: 192, height: 192, contain: true },
    source: "https://github.com/jcooperkai-sys/GGUF-Token-Decoder",
    media: [],
    captions: true,
  },
  {
    slug: "drone-racing-policy",
    name: "Autonomous Drone Racing Policy",
    short: "A neural policy that races a drone through gates.",
    about: [
      "A neural control policy that races a drone through gates. A PPO teacher with full state trains an onboard student that flies from a 64×48 depth image and noisy IMU state, and an analytic gap-centering module handles tight openings.",
      "It outputs thrust and body rates at 100 Hz with no autopilot underneath. In simulation the student reaches 100% success on all three fixed tracks with nominal dynamics, and the gap module was validated in PyBullet.",
    ],
    meta: "Python · PyTorch · Private",
    cover: { src: "/assets/gallery/drone/fpv-race-cooper-circuit-thumb.webp", width: 400, height: 300 },
    media: [
      { kind: "video", thumb: "/assets/gallery/drone/fpv-race-cooper-circuit-thumb.webp", full: "/assets/gallery/drone/fpv-race-cooper-circuit.mp4", width: 640, height: 480, title: "Gate circuit, onboard", alt: "Onboard view of the drone banking toward a green gate on the gate circuit." },
      { kind: "video", thumb: "/assets/gallery/drone/fpv-race-speedway-launch-thumb.webp", full: "/assets/gallery/drone/fpv-race-speedway-launch.mp4", width: 640, height: 480, title: "Speedway launch, onboard", alt: "Onboard view of the drone accelerating off the line toward the first gate." },
      { kind: "video", thumb: "/assets/gallery/drone/fpv-race-speedway-night-thumb.webp", full: "/assets/gallery/drone/fpv-race-speedway-night.mp4", width: 640, height: 480, title: "Speedway at night, onboard", alt: "Onboard view of the drone racing through lit gates in the dark." },
      { kind: "video", thumb: "/assets/gallery/drone/fpv-race-splits-thumb.webp", full: "/assets/gallery/drone/fpv-race-splits.mp4", width: 640, height: 480, title: "Split course, onboard", alt: "Onboard view of the drone threading gates on the split course." },
      { kind: "video", thumb: "/assets/gallery/drone/chase-race-splits-thumb.webp", full: "/assets/gallery/drone/chase-race-splits.mp4", width: 640, height: 480, title: "Split course, chase camera", alt: "Chase-camera view of the drone passing an orange gate on the split course." },
      { kind: "video", thumb: "/assets/gallery/drone/fpv-bando-smokestack-dive-thumb.webp", full: "/assets/gallery/drone/fpv-bando-smokestack-dive.mp4", width: 640, height: 480, title: "Smokestack dive, onboard", alt: "Onboard view of the drone diving down a smokestack." },
    ],
    captions: true,
  },
  {
    slug: "drone-racing-gym",
    name: "Drone Racing Gym",
    short: "A GPU-vectorised quadrotor gate-racing simulator.",
    about: [
      "A quadrotor gate-racing environment in PyTorch that simulates thousands of drones in parallel at 400 Hz. It takes thrust and body-rate commands like an FPV pilot in acro mode, and has a PyBullet backend and renderer for validation and video.",
      "The racing policy trained in it at about 266,000 environment steps per second on one GPU.",
    ],
    meta: "Python · PyTorch · Private",
    cover: { src: "/assets/gallery/gym/chase-split-s-thumb.webp", width: 400, height: 300 },
    media: [
      { kind: "video", thumb: "/assets/gallery/gym/chase-split-s-thumb.webp", full: "/assets/gallery/gym/chase-split-s.mp4", width: 640, height: 480, title: "Split-S, chase camera", alt: "Chase-camera view of a drone approaching an orange gate on the Split-S track in the simulator." },
      { kind: "video", thumb: "/assets/gallery/gym/reference-flyer-chase-thumb.webp", full: "/assets/gallery/gym/reference-flyer-chase.mp4", width: 640, height: 480, title: "Reference flyer on the 64-gate course", alt: "Chase-camera view of the scripted reference flyer passing a gate on the 64-gate speed course." },
      { kind: "image", thumb: "/assets/gallery/gym/chase-frame-thumb.webp", full: "/assets/gallery/gym/chase-frame.webp", width: 640, height: 480, title: "Chase-camera frame", alt: "A single chase-camera frame of a drone approaching a green gate over a grey tiled floor." },
    ],
    captions: true,
  },
  {
    slug: "hisokaos",
    name: "HisokaOS",
    short: "A from-scratch 32-bit x86 operating system in C and assembly.",
    about: [
      "A 32-bit x86 operating system I wrote from scratch in C and assembly. It boots its own kernel in QEMU to an interactive shell, with paging, PCI, an RTL8139 network driver and a RAM filesystem.",
    ],
    meta: "C · MIT · Private",
    cover: { src: "/assets/gallery/hisokaos/setup-thumb.webp", width: 720, height: 400 },
    media: [
      { kind: "image", thumb: "/assets/gallery/hisokaos/boot-thumb.webp", full: "/assets/gallery/hisokaos/boot.png", width: 720, height: 400, title: "Boot", alt: "HisokaOS booting in QEMU: kernel start-up messages on a dark console." },
      { kind: "image", thumb: "/assets/gallery/hisokaos/setup-thumb.webp", full: "/assets/gallery/hisokaos/setup.png", width: 720, height: 400, title: "Setup screen", alt: "The HisokaOS setup screen in QEMU: a green ASCII-art logo and a welcome message on a dark blue console." },
    ],
    captions: true,
  },
  {
    slug: "latent-diffusion",
    name: "Latent Diffusion Image Generator",
    short: "An image generator that runs on a 6 GB consumer GPU.",
    about: [
      "An image generator on a 6 GB consumer GPU. I instantiate the full latent diffusion architecture myself (U-Net, VAE, CLIP text encoder, DDIM scheduler) and load open pretrained weights into it. It loads on demand and unloads itself when idle.",
      "I call it Ducky Diffusion. Every image below came out of it.",
    ],
    meta: "Python · PyTorch · Private",
    cover: { src: "/assets/gallery/ducky/05-thumb.webp", width: 320, height: 320 },
    media: [
      { kind: "image", thumb: "/assets/gallery/ducky/01-thumb.webp", full: "/assets/gallery/ducky/01.webp", width: 512, height: 512, title: "Generation 1", alt: "Two white and tan dogs sitting side by side on a stone path. Generated by Ducky Diffusion." },
      { kind: "image", thumb: "/assets/gallery/ducky/02-thumb.webp", full: "/assets/gallery/ducky/02.webp", width: 512, height: 512, title: "Generation 2", alt: "Sunlight breaking through clouds over a valley framed by flowers. Generated by Ducky Diffusion." },
      { kind: "image", thumb: "/assets/gallery/ducky/03-thumb.webp", full: "/assets/gallery/ducky/03.webp", width: 512, height: 512, title: "Generation 3", alt: "A misty river valley between forested mountains. Generated by Ducky Diffusion." },
      { kind: "image", thumb: "/assets/gallery/ducky/04-thumb.webp", full: "/assets/gallery/ducky/04.webp", width: 512, height: 512, title: "Generation 4", alt: "An oil portrait of an eighteenth-century man in a white wig. Generated by Ducky Diffusion." },
      { kind: "image", thumb: "/assets/gallery/ducky/05-thumb.webp", full: "/assets/gallery/ducky/05.webp", width: 512, height: 512, title: "Generation 5", alt: "A lighthouse on a rocky coast at sunset. Generated by Ducky Diffusion." },
      { kind: "image", thumb: "/assets/gallery/ducky/06-thumb.webp", full: "/assets/gallery/ducky/06.webp", width: 512, height: 512, title: "Generation 6", alt: "A log cabin in snow with smoke rising behind it. Generated by Ducky Diffusion." },
      { kind: "image", thumb: "/assets/gallery/ducky/07-thumb.webp", full: "/assets/gallery/ducky/07.webp", width: 512, height: 512, title: "Generation 7", alt: "A neon city skyline at night with elevated roads. Generated by Ducky Diffusion." },
      { kind: "image", thumb: "/assets/gallery/ducky/08-thumb.webp", full: "/assets/gallery/ducky/08.webp", width: 512, height: 512, title: "Generation 8", alt: "An astronaut standing alone on red desert sand. Generated by Ducky Diffusion." },
      { kind: "image", thumb: "/assets/gallery/ducky/09-thumb.webp", full: "/assets/gallery/ducky/09.webp", width: 512, height: 512, title: "Generation 9", alt: "A bowl of noodle soup with herbs. Generated by Ducky Diffusion." },
      { kind: "image", thumb: "/assets/gallery/ducky/10-thumb.webp", full: "/assets/gallery/ducky/10.webp", width: 512, height: 512, title: "Generation 10", alt: "A fox on a path through a foggy forest. Generated by Ducky Diffusion." },
      { kind: "image", thumb: "/assets/gallery/ducky/11-thumb.webp", full: "/assets/gallery/ducky/11.webp", width: 512, height: 512, title: "Generation 11", alt: "A wood-panelled library corridor lined with books. Generated by Ducky Diffusion." },
      { kind: "image", thumb: "/assets/gallery/ducky/12-thumb.webp", full: "/assets/gallery/ducky/12.webp", width: 512, height: 512, title: "Generation 12", alt: "A white sailboat on turquoise water under palm trees. Generated by Ducky Diffusion." },
      { kind: "image", thumb: "/assets/gallery/ducky/13-thumb.webp", full: "/assets/gallery/ducky/13.webp", width: 512, height: 512, title: "Generation 13", alt: "A humanoid robot standing in a greenhouse. Generated by Ducky Diffusion." },
      { kind: "image", thumb: "/assets/gallery/ducky/14-thumb.webp", full: "/assets/gallery/ducky/14.webp", width: 512, height: 512, title: "Generation 14", alt: "A stone arch bridge over a rocky mountain stream. Generated by Ducky Diffusion." },
      { kind: "image", thumb: "/assets/gallery/ducky/15-thumb.webp", full: "/assets/gallery/ducky/15.webp", width: 512, height: 512, title: "Generation 15", alt: "A suit of plate armor standing in a stone archway. Generated by Ducky Diffusion." },
      { kind: "image", thumb: "/assets/gallery/ducky/16-thumb.webp", full: "/assets/gallery/ducky/16.webp", width: 512, height: 512, title: "Generation 16", alt: "Orange and pink coral on a blue reef. Generated by Ducky Diffusion." },
      { kind: "image", thumb: "/assets/gallery/ducky/17-thumb.webp", full: "/assets/gallery/ducky/17.webp", width: 512, height: 512, title: "Generation 17", alt: "Hot air balloons rising at sunset. Generated by Ducky Diffusion." },
      { kind: "image", thumb: "/assets/gallery/ducky/18-thumb.webp", full: "/assets/gallery/ducky/18.webp", width: 512, height: 512, title: "Generation 18", alt: "Red sandstone cliffs under an evening sky. Generated by Ducky Diffusion." },
      { kind: "image", thumb: "/assets/gallery/ducky/19-thumb.webp", full: "/assets/gallery/ducky/19.webp", width: 512, height: 512, title: "Generation 19", alt: "A saxophone player with an umbrella on a wet city street at night. Generated by Ducky Diffusion." },
      { kind: "image", thumb: "/assets/gallery/ducky/20-thumb.webp", full: "/assets/gallery/ducky/20.webp", width: 512, height: 512, title: "Generation 20", alt: "A thatched treehouse on stilts in a jungle. Generated by Ducky Diffusion." },
      { kind: "image", thumb: "/assets/gallery/ducky/21-thumb.webp", full: "/assets/gallery/ducky/21.webp", width: 512, height: 512, title: "Generation 21", alt: "A miniature typewriter resting on printed pages. Generated by Ducky Diffusion." },
      { kind: "image", thumb: "/assets/gallery/ducky/22-thumb.webp", full: "/assets/gallery/ducky/22.webp", width: 512, height: 512, title: "Generation 22", alt: "A wolf pack on snow under a full moon. Generated by Ducky Diffusion." },
      { kind: "image", thumb: "/assets/gallery/ducky/23-thumb.webp", full: "/assets/gallery/ducky/23.webp", width: 512, height: 512, title: "Generation 23", alt: "A small pagoda in a rock garden. Generated by Ducky Diffusion." },
      { kind: "image", thumb: "/assets/gallery/ducky/24-thumb.webp", full: "/assets/gallery/ducky/24.webp", width: 512, height: 512, title: "Generation 24", alt: "An owl perched on a branch at night. Generated by Ducky Diffusion." },
      { kind: "image", thumb: "/assets/gallery/ducky/25-thumb.webp", full: "/assets/gallery/ducky/25.webp", width: 512, height: 512, title: "Generation 25", alt: "Yellow taxis on a crowded mid-century city avenue. Generated by Ducky Diffusion." },
      { kind: "image", thumb: "/assets/gallery/ducky/26-thumb.webp", full: "/assets/gallery/ducky/26.webp", width: 512, height: 512, title: "Generation 26", alt: "A stone cottage beside a lake. Generated by Ducky Diffusion." },
      { kind: "image", thumb: "/assets/gallery/ducky/27-thumb.webp", full: "/assets/gallery/ducky/27.webp", width: 512, height: 512, title: "Generation 27", alt: "A white cow standing in a green field. Generated by Ducky Diffusion." },
      { kind: "image", thumb: "/assets/gallery/ducky/28-thumb.webp", full: "/assets/gallery/ducky/28.webp", width: 512, height: 512, title: "Generation 28", alt: "A hooded figure among trees in a black and white forest. Generated by Ducky Diffusion." },
      { kind: "image", thumb: "/assets/gallery/ducky/29-thumb.webp", full: "/assets/gallery/ducky/29.webp", width: 512, height: 512, title: "Generation 29", alt: "An astronaut floating above coral. Generated by Ducky Diffusion." },
      { kind: "image", thumb: "/assets/gallery/ducky/30-thumb.webp", full: "/assets/gallery/ducky/30.webp", width: 512, height: 512, title: "Generation 30", alt: "A lighthouse on a sea rock under storm clouds. Generated by Ducky Diffusion." },
      { kind: "image", thumb: "/assets/gallery/ducky/31-thumb.webp", full: "/assets/gallery/ducky/31.webp", width: 512, height: 512, title: "Generation 31", alt: "Tall bare trees against a purple sky. Generated by Ducky Diffusion." },
      { kind: "image", thumb: "/assets/gallery/ducky/32-thumb.webp", full: "/assets/gallery/ducky/32.webp", width: 512, height: 512, title: "Generation 32", alt: "A still life of grapes, pears and strawberries on a table. Generated by Ducky Diffusion." },
      { kind: "image", thumb: "/assets/gallery/ducky/33-thumb.webp", full: "/assets/gallery/ducky/33.webp", width: 512, height: 512, title: "Generation 33", alt: "An empty yellow corridor with office doors. Generated by Ducky Diffusion." },
      { kind: "image", thumb: "/assets/gallery/ducky/34-thumb.webp", full: "/assets/gallery/ducky/34.webp", width: 512, height: 512, title: "Generation 34", alt: "A stone bridge over a stream in autumn leaves. Generated by Ducky Diffusion." },
    ],
    captions: false,
  },
];

export function findProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
