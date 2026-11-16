// Edit everything about the site here.
export const profile = {
  name: "Areej Raj Lamichhane",
  role: "Frontend Developer",
  tagline: "I build responsive React interfaces and turn Figma designs into production-ready UI.",
  status: "Open to internships and junior roles",
  location: "Pokhara, Nepal",
  email: "areejlamichhane@gmail.com",
  github: "https://github.com/Areej-RLC10",
  linkedin: "https://www.linkedin.com/in/areej-lamichhane-97140028b/",
  formKey:"5d4353f0-524b-445c-b449-b89477910d2d", // Web3Forms access key (public, safe in client code)
  url: "https://your-domain.com", // TODO: your deployed URL
  about:
    "Frontend developer with internship experience building React apps, reusable component libraries, and REST API integrations. I turn Figma designs into clean, production-ready UI. I've built full-stack projects with Laravel and MySQL—ranging from an AI text humanizer to a job portal—and I'm actively growing my skills by constantly learning and trying new things. Outside the terminal, you'll find me enjoying music, coffee, gaming, or movies.",
  };

export const projects = [
  {
    title: "AI Text Detector & Humanizer",
    year: "2026",
    description:
      "A web app that detects AI-generated text and rewrites it to read more naturally. I built both the frontend and the backend.",
    stack: ["React", "Tailwind CSS", "Laravel", "MySQL"],
    image: "/ai-humanizer.png" as string, // e.g. "/projects/ai-humanizer.png"
    live: "https://realtext-ai.vercel.app" as string, // change if your live address is different
    repo: "https://github.com/Areej-RLC10/Artificial-HUMANIZER-AI-Humanizer-",
  },
  {
    title: "Online Job Portal",
    year: "2026",
    description:
      "A job portal where candidates browse and apply for roles. React frontend connected to a Laravel backend.",
    stack: ["React", "Laravel", "REST API"],
    image: "/job-portal.png" as string, // e.g. "/projects/job-portal.png"
    live: "" as string,
    repo: "https://github.com/Areej-RLC10/Final-Year-Project",
  },
];

export const experience = [
  {
    role: "Frontend Developer Intern (React)",
    org: "Everest Technologies, Pokhara",
    period: "Nov 2025 – May 2026",
    points: [
      "Built reusable React components (buttons, modals, inputs, data tables) used across multiple pages.",
      "Integrated REST APIs with Axios/Fetch, handling loading, error and empty states.",
      "Shipped responsive, mobile-first layouts with Tailwind CSS and worked from Figma designs.",
      "Used Git feature branches and pull requests; debugged with Chrome and React DevTools.",
    ],
  },
];

export const education = {
  degree: "BSc (Hons) Computing",
  school: "Informatics College Pokhara (London Metropolitan University)",
  period: "2023 – Present",
};

export const skillGroups = [
  {
    name: "Frontend",
    items: ["React", "JavaScript", "Tailwind CSS", "HTML & CSS", "Responsive design", "Component architecture"],
  },
  { name: "Backend & Data", items: ["Laravel", "REST APIs", "Axios / Fetch", "Database management"] },
  { name: "Workflow", items: ["Git & GitHub", "Chrome DevTools", "Agile / Scrum", "UI/UX collaboration"] },
  { name: "AI tools", items: ["ChatGPT", "Claude"] },
];