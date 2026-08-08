import { motion } from "framer-motion";
import SectionTitle from "../components/SectionTitle";

export default function Education() {
  return (
    <section className="px-6 py-32">
      <div className="mx-auto max-w-6xl">

        <SectionTitle
          eyebrow="Education"
          title="Learning, building, improving."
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
          className="rounded-3xl border border-white/10 bg-white/[0.025] p-8 sm:p-10"
        >

          <div className="flex flex-col justify-between gap-6 sm:flex-row">

            <div>

              <p className="text-xs uppercase tracking-[0.25em] text-purple-400">
                Meerut Institute of Engineering and Technology
              </p>

              <h3 className="mt-3 text-2xl font-semibold">
                B.Tech in Computer Science
              </h3>

              <p className="mt-2 text-white/40">
                Meerut, India
              </p>

            </div>

            <div className="sm:text-right">

              <p className="text-sm text-white/30">
                Oct 2023 — Present
              </p>

              <p className="mt-2 text-lg font-medium">
                CGPA 7.1 / 10
              </p>

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}