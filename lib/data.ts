export const profile = {
  name: "Emirhan Keskin",
  role: "Software Engineer",
  email: "emirhankeskindev@gmail.com",
  github: "https://github.com/emodeth",
  linkedin: "https://www.linkedin.com/in/emirhan-keskin-dev/",
  resume: "/resume.pdf",
  company: {
    name: "SevenApps",
    href: "https://sevenapps.co",
    icon: "/logos/sevenapps-icon.png",
  },
};

export interface Entry {
  title: string;
  subtitle: string;
  href: string;
  /** Shown on the right of the row on hover, in place of `meta`. */
  linkLabel: string;
  /** Full-colour square icon, shown in a small rounded tile. */
  icon: string;
  meta?: string;
}

export const work: Entry[] = [
  {
    title: "SevenApps",
    subtitle: "Frontend Developer",
    meta: "Nov 2026 – Present",
    href: "https://sevenapps.co",
    linkLabel: "sevenapps.co",
    icon: "/logos/sevenapps-icon.png",
  },
  {
    title: "Curiouz",
    subtitle: "Frontend Developer",
    meta: "Oct 2026 – Nov 2026",
    href: "https://curiouz.com",
    linkLabel: "curiouz.com",
    icon: "/logos/curiouz.svg",
  },
  {
    title: "SirDash.ai",
    subtitle: "Frontend Developer",
    meta: "Feb 2026 – Jun 2026",
    href: "https://sirdash.ai",
    linkLabel: "sirdash.ai",
    icon: "/logos/sirdash.jpg",
  },
  {
    title: "Stork",
    subtitle: "Frontend Developer",
    meta: "Sep 2024 – Sep 2025",
    href: "https://stork.com.mk/",
    linkLabel: "stork.com.mk",
    icon: "/logos/stork.jpg",
  },
];

export const projects: Entry[] = [
  {
    title: "llimit",
    subtitle: "AI governance for modern teams",
    href: "https://getllimit.com/",
    linkLabel: "getllimit.com",
    icon: "/logos/llimit-favicon.svg",
  },
  {
    title: "gemfolders",
    subtitle: "Folders and bookmarks for Gemini chats",
    href: "https://www.gemfolders.com/",
    linkLabel: "gemfolders.com",
    icon: "/logos/gemfolders.png",
  },
];
