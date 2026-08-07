export interface OtherProject {
  badge: string;
  title: string;
  description: string;
  submeta: string;
  image: string;
  isVideo?: boolean;
  videoSrc?: string;
}

export const otherProjects: OtherProject[] = [
  {
    badge: "Scratch",
    title: "Feeding Frenzy - Scratch",
    description: "Feeding Frenzy V4 is a Scratch mini game where you control a fish that follows your mouse cursor. Your goal is to grow larger by eating black fish to earn points. You must navigate the water carefully to avoid red sharks and pipes. Sharks will eat your fish while pipes reduce your health upon impact. The game ends if you fail to avoid these obstacles.",
    submeta: "Jul 02, 2022",
    image: "/images/feedingfrenzy.png"
  },
  {
    badge: "Scratch",
    title: "Scratch Math - Scratch",
    description: "Scratch Math is an educational quiz game that tests your calculation skills through various difficulty levels. You start the game by pressing the green flag and selecting your preferred challenge. You can choose numbers 0 through 9 for easy calculations or specific letter keys for advanced problems involving rank numbers or hard random questions. For answers in the hundreds or thousands, you must use a period as a decimal separator to be marked correct. If you need to restart the quiz, you can press the spacebar at any time to reset your progress.",
    submeta: "Mar 16, 2024",
    image: "/images/scratchmath.png"
  },
  {
    badge: "Scratch",
    title: "Clean the room V.1.12 - Scratch",
    description: "Clean the Room V.1.12 is a Scratch survival game where you guide a cat using your cursor. You use a weapon to clear your room of invading insects. A shark also appears as a hazard that you must avoid. Touching the shark reduces your life by 1 point. If you stay near the shark for too long, the game ends immediately.",
    submeta: "Mar 14, 2022",
    image: "/images/cleantheroom.png"
  },
  {
    badge: "Scratch",
    title: "Catch the Fish - Scratch",
    description: "Catch the Fish is a Scratch arcade game where you control a diver by moving your mouse. You must click the green flag twice to start the game and avoid a display bug. Your goal is to collect fish across three levels to earn points. Collecting 40 points wins the game. You must avoid the shark. Touching it reduces your life. Staying near the shark ends the game immediately.",
    submeta: "Mar 11, 2022",
    image: "/images/fish.png"
  },
  {
    badge: "Blender",
    title: "Blender 3D Animation",
    description: "This is a A dynamic low-poly sequence featuring smooth camera tracking and vehicle animation. The scene follows a pickup truck through a detailed city environment, concluding with an aerial reveal of a hovering helicopter",
    submeta: "17 February 2025",
    image: "/images/3Danimation.png",
    isVideo: true,
    videoSrc: "/videos/3D-Animation.mp4"
  },
  {
    badge: "Script",
    title: "Script - Win11Debloat",
    description: "Win11Debloat is a modular, PowerShell-driven automation engine designed to streamline, optimize, and privacy-harden Windows 11 installations. Built for power users, system administrators, and IT technicians, it automates the removal of pre-installed bloatware, disables intrusive background AI/telemetry services, and fine-tunes system performance without compromising core operating system stability.",
    submeta: "First commit on July 22 2026",
    image: "/images/Debloat.png"
  },
  {
    badge: "Flutter",
    title: "Flutter - Pawshop",
    description: "Pawshop is a simple e-commerce app built with Flutter, showcasing a modern UI for browsing and purchasing pet products.",
    submeta: "First Commit on 30 July",
    image: "/images/pawshop.png"
  },
  {
    badge: "Next.js Project",
    title: "Terahome",
    description: "This is A landing page project focused on visual clarity, spacing, and structured content presentation for a local internet service provider. Built using Next.js and modern CSS, this study demonstrates how complex pricing matrixes, feature highlights, and promotional calls-to-action can be streamlined into a cohesive, user-friendly interface using clean grid alignment and high-contrast typography.",
    submeta: "First commit on 30 July 2026",
    image: "/images/terahome.png"
  },
  {
    badge: "Next.js Project",
    title: "Project Log-Downtime",
    description: "This project is a full-stack Network Operations & Downtime Analytics Platform designed to track, manage, and analyze critical site outages and infrastructure disruptions in real time. Built with Next.js and Supabase, the application features secure authentication, Role-Based Access Control (RBAC), and automated Row-Level Security (RLS) policies to safeguard operational data. It provides system administrators with an interactive reporting dashboard equipped with calculated operational metrics—such as Mean Time to Resolution (MTTR) and outage frequency—alongside comprehensive incident logging, categorizations, site management tools, and seamless CSV report exports for executive SLA compliance auditing.",
    submeta: "First Commit on 4 August 2026",
    image: "/images/log-downtime.png"
  }
];
