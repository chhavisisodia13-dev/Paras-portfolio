import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
} from "lucide-react";
import SectionTitle from "../components/SectionTitle";

export default function Contact() {
  return (
    <section
      id="contact"
      className="px-6 py-32"
    >
      <div className="mx-auto max-w-6xl">

        <SectionTitle
          eyebrow="Contact"
          title="Let's build something intelligent."
          description="Open to software engineering, full-stack and AI-focused opportunities."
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
          className="relative overflow-hidden rounded-[35px] border border-white/10 bg-white/[0.025] p-8 sm:p-12"
        >

          {/* Glow */}
          <div className="pointer-events-none absolute -right-40 -top-40 h-[400px] w-[400px] rounded-full bg-purple-600/10 blur-[120px]" />

          <div className="relative">

            <p className="text-xs tracking-[0.25em] text-white/30">
              HAVE A ROLE OR PROJECT?
            </p>

            <p className="mt-5 text-2xl font-medium tracking-tight sm:text-4xl">
              Let's connect and build something impactful.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap gap-3">

              <a
                href="mailto:"
                className="flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium !text-black transition hover:bg-white/80"
              >
                <Mail size={16} />

                Email Me

                <ArrowUpRight size={15} />
              </a>

              <a
  href="https://github.com/paras84393"                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/10 px-5 py-3 text-sm text-white/60 transition hover:bg-white/5 hover:text-white"
              >
                GitHub ↗
              </a>

              <a
  href="https://www.linkedin.com/in/paras-jain-20b3973b5/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/10 px-5 py-3 text-sm text-white/60 transition hover:bg-white/5 hover:text-white"
              >
                LinkedIn ↗
              </a>

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}