import { motion } from "framer-motion";
import SectionTitle from "../components/SectionTitle";

export default function Experience() {
  return (
    <section
      id="experience"
      className="px-6 py-32"
    >
      <div className="mx-auto max-w-6xl">

        <SectionTitle
          eyebrow="Experience"
          title="Engineering through collaboration."
          description="Experience working on software development, full-stack applications and engineering workflows."
        />

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          className="rounded-[30px] border border-white/10 bg-white/[0.025] p-8 sm:p-10"
        >

          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">

            <div>

              <p className="text-xs uppercase tracking-[0.25em] text-purple-400">
                GDG ON CAMPUS
              </p>

              <h3 className="mt-3 text-2xl font-semibold">
                Software Development Engineer
              </h3>

              <p className="mt-2 text-white/30">
                Member
              </p>

            </div>

            <span className="rounded-full border border-white/10 px-4 py-2 text-xs text-white/40">
              Experience
            </span>

          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">

            <div className="rounded-2xl border border-white/10 p-5">
              <p className="text-sm leading-7 text-white/50">
                Built and maintained full-stack MERN applications with
                responsive interfaces and REST API integrations.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 p-5">
              <p className="text-sm leading-7 text-white/50">
                Worked with frontend and backend integration, debugging,
                performance improvements and code reviews.
              </p>
            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}