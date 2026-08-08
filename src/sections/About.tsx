import { motion } from "framer-motion";
import SectionTitle from "../components/SectionTitle";

export default function About() {
  return (
    <section
      id="about"
      className="px-6 py-32"
    >
      <div className="mx-auto max-w-6xl">

        <SectionTitle
          eyebrow="About"
          title="Building at the intersection of AI and full-stack engineering."
          description="A developer focused on building scalable applications and intelligent systems."
        />

        <div className="grid gap-6 lg:grid-cols-2">

          {/* Main */}
          <motion.div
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
            className="rounded-[30px] border border-white/10 bg-white/[0.025] p-8"
          >

            <p className="text-lg leading-8 text-white/50">
              I'm Paras Jain, an Agentic AI + MERN Stack Developer focused
              on building production-grade full-stack applications,
              real-time systems and AI-integrated pipelines.
            </p>

            <p className="mt-6 text-lg leading-8 text-white/50">
              My work combines modern web technologies with AI capabilities,
              including LLM integration, agentic workflows, retrieval
              augmented generation and real-time communication.
            </p>

          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">

            <div className="rounded-[30px] border border-white/10 bg-white/[0.025] p-8">
              <p className="text-4xl font-semibold">
                MERN
              </p>

              <p className="mt-3 text-sm text-white/30">
                Full-stack development
              </p>
            </div>

            <div className="rounded-[30px] border border-white/10 bg-white/[0.025] p-8">
              <p className="text-4xl font-semibold">
                AI
              </p>

              <p className="mt-3 text-sm text-white/30">
                Agentic AI & LLM systems
              </p>
            </div>

            <div className="rounded-[30px] border border-white/10 bg-white/[0.025] p-8">
              <p className="text-4xl font-semibold">
                7.1
              </p>

              <p className="mt-3 text-sm text-white/30">
                Current CGPA
              </p>
            </div>

            <div className="rounded-[30px] border border-white/10 bg-white/[0.025] p-8">
              <p className="text-4xl font-semibold">
                MIET
              </p>

              <p className="mt-3 text-sm text-white/30">
                B.Tech Computer Science
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}