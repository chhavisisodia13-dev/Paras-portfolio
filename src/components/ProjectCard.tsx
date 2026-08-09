import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { Project } from "../data/projects";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({
  project,
  index,
}: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
      }}
      className="group overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.025]"
    >
      {/* Project Preview */}
      <div className="relative mx-4 mt-4 h-[300px] overflow-hidden rounded-[22px] border border-white/10 bg-[#090909]">

        {/* Browser Header */}
        <div className="absolute left-0 top-0 z-20 flex w-full items-center gap-2 border-b border-white/10 bg-black/70 px-5 py-3 backdrop-blur-md">

          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />

          <div className="ml-4 h-6 flex-1 rounded-full bg-white/[0.05]" />

        </div>

        {/* Real Project Screenshot */}
        <div className="relative h-full overflow-hidden pt-8">

          {project.image ? (
            <motion.img
              src={project.image}
              alt={`${project.title} website preview`}
              initial={{ scale: 1 }}
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.6 }}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="flex h-full items-center justify-center">

              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-[70%] rounded-2xl border border-white/10 bg-white/[0.04] p-5"
              >

                <div className="mb-5 h-3 w-24 rounded-full bg-white/10" />

                <div className="grid grid-cols-3 gap-3">
                  <div className="h-20 rounded-xl bg-white/[0.03]" />
                  <div className="h-20 rounded-xl bg-white/[0.03]" />
                  <div className="h-20 rounded-xl bg-white/[0.03]" />
                </div>

                <div className="mt-3 h-16 rounded-xl bg-white/[0.03]" />

              </motion.div>

            </div>
          )}

        </div>

        {/* Dark Overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        {/* Project Number */}
        <span className="absolute bottom-5 left-5 z-20 text-xs text-white/40">
          {project.number}
        </span>

      </div>

      {/* Project Information */}
      <div className="p-7 sm:p-9">

        <div className="flex items-start justify-between gap-5">

          <div>

            <p className="mb-3 text-xs tracking-[0.25em] text-purple-400">
              {project.category}
            </p>

            <h3 className="text-3xl font-semibold text-white">
              {project.title}
            </h3>

          </div>

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 transition duration-300 group-hover:bg-white group-hover:text-black">

            <ArrowUpRight size={18} />

          </div>

        </div>

        {/* Description */}
        <p className="mt-5 text-sm leading-7 text-white/40">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="mt-6 flex flex-wrap gap-2">

          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/40"
            >
              {technology}
            </span>
          ))}

        </div>

        {/* Live Project Button */}
        <div className="mt-8">

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition hover:bg-white/80"
          >
            <ExternalLink size={16} />

            Open Live Project

            <ArrowUpRight size={15} />
          </a>

        </div>

      </div>

    </motion.article>
  );
}