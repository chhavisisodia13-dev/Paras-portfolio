import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-6">

      {/* Background glow */}
      <div className="pointer-events-none absolute left-[10%] top-[20%] h-[400px] w-[400px] rounded-full bg-purple-600/10 blur-[140px]" />

      <div className="pointer-events-none absolute right-[10%] top-[30%] h-[350px] w-[350px] rounded-full bg-blue-600/10 blur-[140px]" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-20 pt-24 lg:grid-cols-2">

        {/* LEFT */}
        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.9,
          }}
        >

          {/* Availability */}
          <div className="mb-8 flex items-center gap-3">

            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />

            <span className="text-xs uppercase tracking-[0.25em] text-white/50">
              Available for opportunities
            </span>

          </div>

          {/* Label */}
          <p className="mb-5 text-sm uppercase tracking-[0.4em] text-purple-400">
            AGENTIC AI × MERN
          </p>

          {/* Name */}
          <p className="mb-4 text-sm font-medium tracking-[0.3em] text-white/30">
            PARAS JAIN
          </p>

          {/* Heading */}
          <h1 className="text-6xl font-semibold leading-[0.95] tracking-[-0.05em] sm:text-7xl lg:text-[80px]">

            Building

            <span className="block text-white/20">
              intelligent
            </span>

            <span className="block bg-gradient-to-r from-white via-purple-200 to-blue-400 bg-clip-text text-transparent">
              digital products.
            </span>

          </h1>

          {/* Description */}
          <p className="mt-8 max-w-xl text-base leading-8 text-white/45 sm:text-lg">
            Agentic AI + MERN Stack Developer building production-grade
            full-stack applications, real-time systems and
            AI-integrated pipelines.
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">

            <a
              href="#work"
              className="group flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-medium !text-black transition hover:bg-white/80"
            >
              Explore my work

              <ArrowUpRight
                size={17}
                className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="/resume.pdf"
              download
              className="rounded-full border border-white/10 bg-white/[0.03] px-6 py-3 text-sm transition hover:bg-white/10"
            >
              Download CV
            </a>

          </div>

          {/* Social links */}
          <div className="mt-8 flex gap-3">

 <a
  href="https://github.com/paras84393"
  target="_blank"
  rel="noopener noreferrer"
  className="rounded-full border border-white/10 px-4 py-2 text-xs text-white/40 transition hover:bg-white/5 hover:text-white"
>
  GitHub ↗
</a>

          <a
  href="https://www.linkedin.com/in/paras-jain-20b3973b5/"
  target="_blank"
  rel="noopener noreferrer"
  className="rounded-full border border-white/10 px-4 py-2 text-xs text-white/40 transition hover:bg-white/5 hover:text-white"
>
  LinkedIn ↗
</a>

          </div>

        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.7,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 1.2,
          }}
          className="relative mx-auto hidden h-[500px] w-[500px] lg:block"
        >

          {/* Outer orbit */}
          <motion.div
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-10 rounded-full border border-white/10"
          />

          {/* Inner orbit */}
          <motion.div
            animate={{
              rotate: -360,
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-24 rounded-full border border-purple-500/20"
          />

          {/* Center */}
          <div className="absolute left-1/2 top-1/2 flex h-56 w-56 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[40px] border border-white/10 bg-white/[0.04] shadow-2xl shadow-purple-500/10 backdrop-blur-2xl">

            <div className="text-center">

              <div className="text-7xl font-semibold tracking-tighter">
                PJ
              </div>

              <div className="mt-3 text-xs uppercase tracking-[0.35em] text-white/30">
                Agentic AI
              </div>

            </div>

          </div>

        </motion.div>

      </div>

      {/* Scroll */}
      <a
        href="#work"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/30"
      >
        <ArrowDown className="animate-bounce" />
      </a>

    </section>
  );
}