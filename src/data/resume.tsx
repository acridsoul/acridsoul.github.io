import { Icons } from "@/components/icons";
import { House } from "lucide-react";
import { Python } from "@/components/ui/svgs/python";
import { Typescript } from "@/components/ui/svgs/typescript";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { Astro } from "@/components/ui/svgs/astro";
import { Docker } from "@/components/ui/svgs/docker";

export const DATA = {
  name: "Austin Githinji",
  initials: "AG",
  url: "https://www.austingithinji.dev",
  location: "Kenya",
  locationLink: "https://www.google.com/maps/search/Nairobi,+Kenya",
  description:
    "Cybersecurity-focused IT graduate with hands-on experience in ethical hacking, security operations, and building reliable digital systems.",
  summary:
    "I am an Information Technology graduate building my career in cybersecurity. My experience spans ethical hacking labs, endpoint security, user and network support, and practical software development. I have also worked on single sign-on with role-based access control. I bring a hands-on approach to security and a strong foundation in the IT systems that security teams protect.",
  avatarUrl: "/laptop-guy.png",
  ogImage: "/laptop-guy.png",
  sections: {
    about: { order: 1, enabled: true, heading: "About" },
    work: { order: 2, enabled: true, heading: "Experience", presentLabel: "Present" },
    education: { order: 3, enabled: true, heading: "Education" },
    skills: { order: 4, enabled: true, heading: "Security & Technical Skills" },
    projects: {
      order: 5,
      enabled: true,
      label: "Selected Work",
      heading: "Projects with practical impact",
      text: "A selection of security, web, and systems work.",
    },
    hackathons: {
      order: 7,
      enabled: false,
      label: "Hackathons",
      heading: "Hackathons",
      text: "",
    },
    photos: { order: 6, enabled: false, heading: "Photos" },
    contact: {
      order: 8,
      enabled: true,
      label: "Contact",
      heading: "Let’s talk about security and IT",
      text: "I’m open to entry-level cybersecurity opportunities and IT roles where I can help secure and support real-world systems.",
    },
  },
  photos: [],
  skills: [
    { name: "Ethical Hacking", icon: null },
    { name: "Vulnerability Assessment", icon: null },
    { name: "Security Analysis", icon: null },
    { name: "Kali Linux", icon: null },
    { name: "Metasploit", icon: null },
    { name: "Wireshark", icon: null },
    { name: "SpiderFoot", icon: null },
    { name: "Dirbuster", icon: null },
    { name: "Python", icon: Python },
    { name: "Bash", icon: null },
    { name: "Linux", icon: null },
    { name: "Endpoint Security", icon: null },
    { name: "Network Support", icon: null },
    { name: "RBAC / SSO", icon: null },
    { name: "React", icon: ReactLight },
    { name: "TypeScript", icon: Typescript },
    { name: "Astro", icon: Astro },
    { name: "Docker", icon: Docker },
  ],
  navbar: [{ href: "/", icon: House, label: "Home" }],
  contact: {
    email: "devaustingithinji@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/acridsoul",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/austin-githinji-3a3470265/",
        icon: Icons.linkedin,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:devaustingithinji@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },
  work: [
    {
      company: "Kenya Broadcasting Corporation",
      href: "https://www.kbc.co.ke/",
      badges: ["Industrial Attachment", "IT & Security"],
      location: "Nairobi, Kenya",
      title: "Software Developer / IT Support Attache",
      logoUrl: "/experience-logos/kbc-logo.jpg",
      start: "January 2026",
      end: "April 2026",
      description:
        "Supported operating system and application installation, user support, network setup, PC and printer troubleshooting, and endpoint security. Contributed to internal React/TanStack applications, centralized digital identity, and role-based access control. CV-reported outcomes include a 60–70% reduction in ICT administrative workload and fewer password-related helpdesk tickets.",
    },
    {
      company: "Cyber Shujaa (USIU-Africa)",
      href: "https://cybershujaa.co.ke/",
      badges: ["Cisco Ethical Hacker", "Distinction"],
      location: "Kenya",
      title: "Cybersecurity Trainee",
      logoUrl: "/experience-logos/cybershujaa-logos.png",
      start: "June 2025",
      end: "August 2025",
      description:
        "Completed instructor-led Cisco Ethical Hacker training and passed the practical examination with distinction. Practiced penetration-testing and vulnerability-assessment techniques in TryHackMe and Hack The Box labs, using Kali Linux, Metasploit, SpiderFoot, Dirbuster, and Wireshark. Analyzed lab logs and network data and developed Python and Bash scripting skills.",
    },
    {
      company: "Codveda Technologies",
      href: "https://codveda.com/",
      badges: ["Python", "Django"],
      location: "Remote",
      title: "Python Developer Trainee",
      logoUrl: "/experience-logos/codveda-logo.jpg",
      start: "November 2025",
      end: "January 2026",
      description:
        "Developed backend APIs and digital services with Python and Django, managed Django applications, and worked on efficient algorithms and backtracking solutions.",
    },
    {
      company: "A.C.K. St Stephen’s Church",
      href: "https://ackchurchgatuanyaga.com/",
      badges: ["IT Operations", "Web Development"],
      location: "Gatuanyaga, Kenya",
      title: "IT Specialist and Software Developer",
      logoUrl: "/experience-logos/church-logo.png",
      start: "December 2022",
      end: undefined,
      description:
        "Manage technology supporting church operations, including Linux and Windows systems, networks, and multi-screen audio-visual equipment. Built and maintain the church website, integrated M-Pesa Daraja STK Push for offerings, digitized liturgy workflows, and wrote Python and Bash scripts to automate routine tasks.",
    },
  ],
  education: [
    {
      school: "Mount Kenya University",
      href: "https://www.mku.ac.ke/",
      degree: "Bachelor of Science in Information Technology",
      logoUrl: "/experience-logos/mku-logo.jpg",
      start: "2021",
      end: "August 2026",
    },
  ],
  projects: [
    {
      title: "Clear-Mark",
      href: "https://github.com/acridsoul/Clear-Mark",
      dates: "2024–2025",
      active: true,
      description:
        "Built a browser extension that improves the viewing experience on Documentary Area. The open-source project has earned community recognition, with 38 stars and 3 forks in the October 2026 GitHub snapshot.",
      technologies: ["JavaScript", "Browser Extension"],
      links: [
        { type: "Source", href: "https://github.com/acridsoul/Clear-Mark", icon: <Icons.github className="size-3" /> },
      ],
      image: "",
      video: "",
    },
    {
      title: "ACK Church Website",
      href: "https://ackchurchgatuanyaga.com/",
      dates: "2026",
      active: true,
      description:
        "Built a website for church sermons and notices and integrated M-Pesa Daraja STK Push payments for church offerings. The work also supports digital liturgy and routine administrative tasks.",
      technologies: ["TypeScript", "React", "M-Pesa Daraja API", "Python", "Bash"],
      links: [
        { type: "Website", href: "https://ackchurchgatuanyaga.com/", icon: <Icons.globe className="size-3" /> },
        { type: "Source", href: "https://github.com/acridsoul/ack-church-website", icon: <Icons.github className="size-3" /> },
      ],
      image: "",
      video: "",
    },
  ],
  hackathons: [],
} as const;
