import { motion } from "framer-motion";
import SectionTitle from "../components/SectionTitle";

const skillGroups = [
  {
    title: "Languages",
    skills: [
      "JavaScript",
      "Python",
      "SQL",
    ],
  },

  {
    title: "MERN Stack",
    skills: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
    ],
  },

  {
    title: "Frontend",
    skills: [
      "React",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "Responsive Design",
    ],
  },

  {
    title: "Backend & APIs",
    skills: [
      "REST APIs",
      "WebSockets",
      "Socket.io",
      "Authentication",
      "Middleware",
    ],
  },

  {
    title: "AI / ML",
    skills: [
      "LLM Integration",
      "LangChain",
      "LangGraph",
      "RAG",
      "Claude",
      "AI Agents",
    ],
  },

  {
    title: "Databases & Tools",
    skills: [
      "MongoDB",
      "PostgreSQL",
      "Git",
      "GitHub",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="px-6 py-32"
    >
      <div className="mx-auto max-w-6xl">

        <SectionTitle
          eyebrow="Stack"
          title="Tools I use to build."
          description="A combination of full-stack engineering, real-time systems and modern AI technologies."
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">

          {skillGroups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: index * 0.08,
              }}
              className="rounded-[28px] border border-white/10 bg-white/[0.025] p-7"
            >

              <h3 className="text-lg font-medium">
                {group.title}
              </h3>

              <div className="mt-5 flex flex-wrap gap-2">

                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 px-3 py-2 text-xs text-white/50"
                  >
                    {skill}
                  </span>
                ))}

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}