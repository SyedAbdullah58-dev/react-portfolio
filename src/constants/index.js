import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";
import { FaXTwitter, FaUpwork } from "react-icons/fa6";
import { SiFiverr } from "react-icons/si";

import project1 from "../assets/projects/web1.jpg";
import project2 from "../assets/projects/s5.jpg";
import project3 from "../assets/JobsPage.jpg";

export const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#hire", label: "Hire Me" },
  { href: "#contact", label: "Contact" },
];

export const SOCIAL_LINKS = [
  { href: "https://www.linkedin.com/in/syed-abdullah-software-engineer/", label: "LinkedIn", icon: FaLinkedin },
  { href: "https://github.com/SyedAbdullah58-dev", label: "GitHub", icon: FaGithub },
  { href: "https://x.com/SyedAbd96331214", label: "X (Twitter)", icon: FaXTwitter },
  { href: "https://www.instagram.com/syed_abdullah_sh/", label: "Instagram", icon: FaInstagram },
];

export const FREELANCE_LINKS = [
  {
    href: "https://www.upwork.com/freelancers/~01b92bf0ea00b68dd5",
    label: "Upwork",
    icon: FaUpwork,
    color: "text-green-500",
    blurb: "Long-term or hourly contracts for backend, API and full-stack work.",
  },
  {
    href: "https://www.fiverr.com/syed_abdulla?up_rollout=true",
    label: "Fiverr",
    icon: SiFiverr,
    color: "text-emerald-400",
    blurb: "Fixed-price gigs for web apps, REST APIs and bug fixes.",
  },
];

export const HERO_CONTENT = `Full-stack software engineer building scalable microservices and REST APIs with .NET Core and Java (Quarkus), and modern web and mobile frontends with Vue, React and Flutter. I also bring AI into real products and workflows using Claude and n8n automation, most recently building an AI-powered Time Off Assistant for our Employee Access Portal.`;

export const ABOUT_TEXT = `I'm Syed Abdullah, a software engineer at Contour Software with 5+ years of experience across backend, web and mobile development. My day-to-day is designing REST APIs in a microservices architecture with .NET Core and Java/Quarkus, integrating with ERP systems and building Vue.js frontends, while working directly with clients to turn requirements into working software. Lately I've been focused on AI: using Claude to build smarter features, like a Time Off Assistant in our Employee Access Portal, and automating business workflows with n8n. I enjoy solving hard problems, learning from the people around me, and growing both as an engineer and as a person. Outside of work, you'll find me meeting new people and staying fit.`;

export const EXPERIENCES = [
  {
    year: "Feb 2024 - Present",
    role: "Software Developer",
    company: "Contour Software",
    description: [
      "Develop and scale secure REST APIs within a microservices architecture, with efficient inter-service communication.",
      "Build backend services in Java with Quarkus alongside .NET Core.",
      "Developed an AI-powered Time Off Assistant for the Employee Access Portal using Claude.",
      "Automate business workflows with n8n, connecting internal systems and AI steps.",
      "Build user interfaces with Vue.js.",
      "Integrate with ERP systems through their APIs.",
      "Work directly with clients to gather requirements and report progress throughout development.",
    ],
    technologies: [".NET Core", "Java", "Quarkus", "Claude AI", "n8n", "Vue.js", "SQL Server", "Microservices"],
  },
  {
    year: "May 2022 - Feb 2024",
    role: "Junior Software Developer",
    company: "Contour Software",
    description: [
      "Worked on a complete revamp of the Employee Access Portal, improving functionality, user experience and security.",
      "Developed RESTful APIs using .NET Core 6, following clean architecture principles.",
      "Designed and implemented a microservices architecture using the API Gateway pattern for modular, scalable development.",
      "Contributed to database design, optimizing data storage, retrieval and query performance.",
      "Built a worker service for asynchronous processing that reads CSV files and sends their data to an API for processing.",
    ],
    technologies: [
      "C#",
      "ASP.NET Core",
      "Entity Framework",
      "SQL Server",
      "Vue.js",
      "REST APIs",
      "ASP.NET MVC",
      "Agile",
    ],
  },
  {
    year: "Dec 2021 - Apr 2022",
    role: "Trainee Software Developer",
    company: "Contour Software",
    description: [
      "Completed full-stack web development training covering Java/Spring Boot, C#/.NET Core and React.",
    ],
    technologies: ["Java", "Spring Boot", "C#", ".NET Core", "React"],
  },
  {
    year: "Jun 2021 - Nov 2021",
    role: "Flutter Developer",
    company: "Techorra",
    description: [
      "Built and maintained cross-platform mobile apps with Flutter.",
      "Worked with UI/UX designers to implement responsive, user-friendly interfaces.",
      "Optimized app performance and integrated third-party APIs.",
      "Tested features thoroughly and resolved bugs with the team.",
    ],
    technologies: ["Dart", "Flutter", "Firebase", "REST APIs"],
  },
];

// Add `github` and/or `demo` URLs to a project to show link buttons on its card.
export const PROJECTS = [
  {
    title: "Employee Access Portal",
    image: project1,
    description:
      "A complete revamp of a legacy employee portal, rebuilt on a microservices architecture. Independent .NET Core services handle areas like user management and notifications, with an Ocelot API Gateway routing client requests and RabbitMQ handling asynchronous messaging between services.",
    technologies: [".NET Core", "C#", "Microservices", "Ocelot", "RabbitMQ", "Vue.js", "SQL Server"],
    github: "",
    demo: "",
  },
  {
    title: "Social Media App",
    image: project2,
    description:
      "A cross-platform Flutter app for iOS and Android with real-time messaging, media sharing, personalized news feeds and push notifications, backed by Firebase.",
    technologies: ["Dart", "Flutter", "Firebase"],
    github: "",
    demo: "",
  },
  {
    title: "React Jobs Portal",
    image: project3,
    description:
      "A job board built with React where candidates can search, apply for and track jobs, and employers can post listings and review applications.",
    technologies: ["React", "JavaScript", "HTML", "CSS"],
    github: "",
    demo: "",
  },
];

export const CONTACT = {
  phoneNo: "+92 3341157461",
  email: "syedabdullah199758@gmail.com",
};
