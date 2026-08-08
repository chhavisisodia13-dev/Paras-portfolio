export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  liveUrl: string;
  githubUrl?: string;
  featured: boolean;
}

export const projects: Project[] = [
  

  {
    id: "agentverse",
    number: "02",
    title: "AgentVerse",
    category: "AGENTIC AI",
    description:
      "An AI-focused application exploring intelligent agents, LLM-powered workflows and modern AI interactions.",
    technologies: [
      "React",
      "Node.js",
      "AI Agents",
      "LLM",
      "REST APIs",
    ],
    liveUrl: "https://agent-verse-teal.vercel.app/",
    featured: true,
  },

  {
    id: "lead-generator",
    number: "03",
    title: "Lead Generator",
    category: "AI × AUTOMATION",
    description:
      "An intelligent lead-generation application designed to streamline prospect discovery and automate parts of the lead workflow.",
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "AI",
      "REST APIs",
    ],
    liveUrl: "https://lead-generator-self-pi.vercel.app/login",
    featured: true,
  },

  {
    id: "pdf-summarizer",
    number: "04",
    title: "AI PDF Summarizer",
    category: "GENERATIVE AI",
    description:
      "An AI-powered application for extracting and summarizing important information from lengthy PDF documents.",
    technologies: [
      "Python",
      "Streamlit",
      "LLM",
      "PDF Processing",
      "Generative AI",
    ],
    liveUrl: "https://fvphysmdf82nawvpfurbvv.streamlit.app/",
    featured: true,
  },

  {
    id: "career-coach",
    number: "05",
    title: "Career Coach",
    category: "AI × CAREER",
    description:
      "An AI-powered career assistant designed to provide users with career guidance and personalized recommendations.",
    technologies: [
      "Python",
      "Streamlit",
      "AI",
      "LLM",
    ],
    liveUrl:
      "https://carrer-coach-bucjw5u4fu7zqtwlnyrszw.streamlit.app/",
    featured: true,
  },

  {
    id: "formy",
    number: "06",
    title: "Formy",
    category: "WEB APPLICATION",
    description:
      "A modern web application focused on a clean, responsive and interactive digital experience.",
    technologies: [
      "React",
      "JavaScript",
      "Responsive Design",
      "Web APIs",
    ],
    liveUrl: "https://formy-m5bu-psi.vercel.app/",
    featured: true,
  },

  {
    id: "siteguide",
    number: "07",
    title: "SiteGuide",
    category: "AI × CONSTRUCTION",
    description:
      "An AI-powered construction copilot that unifies estimation, scheduling, analytics and intelligent workflows into one platform.",
    technologies: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "TypeScript",
      "Tailwind CSS",
      "REST APIs",
    ],
    liveUrl: "https://site-guide-rho.vercel.app/",
    featured: false,
  },

  {
    id: "boardly",
    number: "08",
    title: "Boardly",
    category: "REAL-TIME COLLABORATION",
    description:
      "A real-time collaborative whiteboard supporting synchronized canvas state and multi-user collaboration.",
    technologies: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Socket.io",
      "WebSockets",
      "FastAPI",
    ],
    liveUrl: "https://boardly-72mj.onrender.com/",
    featured: false,
  },

  {
    id: "diffx",
    number: "09",
    title: "DiffX",
    category: "AI DEVELOPER TOOL",
    description:
      "An AI-powered Git diff review platform providing code explanation, commit message generation and automated developer workflows.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "TypeScript",
      "OpenAI API",
      "WebSockets",
      "Tailwind CSS",
    ],
    liveUrl: "https://diff-frontend-two.vercel.app/",
    featured: false,
  },
  {
    id: "heartlink",
    number: "01",
    title: "HeartLink",
    category: "FULL-STACK APPLICATION",
    description:
      "A deployed web application built with a modern full-stack architecture and an interactive user experience.",
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
    ],
    liveUrl: "https://heartlink-phi.vercel.app/",
    featured: true,
  },
];