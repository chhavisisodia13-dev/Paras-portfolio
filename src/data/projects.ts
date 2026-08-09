export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  liveUrl: string;
  githubUrl?: string;
  image?: string;
  featured: boolean;
}

export const projects: Project[] = [
    {
    id: "formy",
    number: "11",
    title: "Formy",
    category: "WEB APPLICATION",
    description:
      "Modern web application focused on creating a clean and interactive user experience around forms and digital workflows.",
    technologies: [
      "React",
      "JavaScript",
      "Vite",
      "Tailwind CSS",
    ],
    liveUrl: "https://formy-m5bu-psi.vercel.app/",
    image: "/projects/formy.png",
    featured: true,
  },
   {
    id: "pdf-summarizer",
    number: "09",
    title: "AI PDF Summarizer",
    category: "GENERATIVE AI",
    description:
      "AI-powered application that analyzes uploaded PDF documents and generates useful summaries from their content.",
    technologies: [
      "Python",
      "Streamlit",
      "Groq API",
      "LLM",
      "Generative AI",
    ],
    liveUrl: "https://fvphysmdf82nawvpfurbvv.streamlit.app/",
    image: "/projects/pdf-summarizer.png",
    featured: true,
  },
   {
    id: "diff",
    number: "03",
    title: "Diff",
    category: "DEVELOPER TOOL",
    description:
      "A modern web-based comparison tool designed to make differences between content clear, visual and easy to understand.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
    ],
    liveUrl: "https://diff-frontend-two.vercel.app/",
    image: "/projects/diff.png",
    featured: true,
  },
   {
    id: "career-coach",
    number: "10",
    title: "Career Coach",
    category: "AI × CAREER",
    description:
      "AI-powered career assistance platform designed to help users explore career-related guidance and improve their professional journey.",
    technologies: [
      "Python",
      "Streamlit",
      "AI",
      "LLM",
    ],
    liveUrl:
      "https://carrer-coach-bucjw5u4fu7zqtwlnyrszw.streamlit.app/",
    image: "/projects/career-coach.png",
    featured: true,
  },


  {
    id: "boardly",
    number: "02",
    title: "Boardly",
    category: "REAL-TIME COLLABORATION",
    description:
      "Real-time collaborative whiteboard application with synchronized canvas state, multi-user collaboration and live communication.",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Socket.io",
      "WebSockets",
    ],
    liveUrl: "https://boardly-72mj.onrender.com/",
    image: "/projects/boardly.png",
    featured: true,
  },
  

 

  {
    id: "flavours",
    number: "04",
    title: "Flavours",
    category: "FOOD × E-COMMERCE",
    description:
      "A modern food-focused web application with an interactive interface designed around discovering and exploring products.",
    technologies: [
      "React",
      "JavaScript",
      "Vite",
      "Tailwind CSS",
    ],
    liveUrl: "https://flavours-jade.vercel.app/",
    image: "/projects/flavours.png",
    featured: true,
  },

  {
    id: "estate",
    number: "05",
    title: "Estate",
    category: "REAL ESTATE",
    description:
      "Modern real-estate platform designed for browsing and exploring property listings through a clean responsive interface.",
    technologies: [
      "React",
      "JavaScript",
      "Vite",
      "Tailwind CSS",
    ],
    liveUrl: "https://estate-puce-iota.vercel.app/",
    image: "/projects/estate.png",
    featured: true,
  },

 

  {
    id: "agentverse",
    number: "07",
    title: "AgentVerse",
    category: "AGENTIC AI",
    description:
      "AI agent platform bringing customizable intelligent agents and conversational experiences together in a modern web interface.",
    technologies: [
      "React",
      "TypeScript",
      "AI",
      "LLM",
      "Vite",
    ],
    liveUrl: "https://agent-verse-teal.vercel.app/",
    image: "/projects/agentverse.png",
    featured: true,
  },

  {
    id: "lead-generator",
    number: "08",
    title: "Lead Generator",
    category: "AI × AUTOMATION",
    description:
      "Lead generation application designed to streamline the process of discovering and managing potential business leads.",
    technologies: [
      "React",
      "TypeScript",
      "AI",
      "REST API",
      "Tailwind CSS",
    ],
    liveUrl: "https://lead-generator-self-pi.vercel.app/login",
    image: "/projects/lead-generator.png",
    featured: true,
  },

 

 
  {
    id: "siteguide",
    number: "01",
    title: "SiteGuide",
    category: "AI × CONSTRUCTION",
    description:
      "AI-powered construction copilot combining estimation, scheduling, analytics and intelligent workflows into one full-stack platform.",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "TypeScript",
      "Tailwind",
    ],
    liveUrl: "https://site-guide-rho.vercel.app/",
    image: "/projects/siteguide.png",
    featured: true,
  },
 {
    id: "heartlink",
    number: "06",
    title: "HeartLink",
    category: "AI × HEALTHCARE",
    description:
      "A healthcare-focused platform designed to support longitudinal patient information and provide useful context for care teams.",
    technologies: [
      "React",
      "TypeScript",
      "AI",
      "REST API",
      "Tailwind CSS",
    ],
    liveUrl: "https://heartlink-phi.vercel.app/",
    image: "/projects/heartlink.png",
    featured: true,
  },

];