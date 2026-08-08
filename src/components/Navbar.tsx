import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  {
    label: "Work",
    href: "#work",
  },
  {
    label: "About",
    href: "#about",
  },
  {
    label: "Stack",
    href: "#stack",
  },
  {
    label: "Experience",
    href: "#experience",
  },
  {
    label: "Contact",
    href: "#contact",
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7 }}
      className="fixed left-0 top-0 z-50 w-full"
    >
      <div className="mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-full border border-white/10 bg-black/50 px-5 py-3 backdrop-blur-xl">

        <a
          href="#"
          className="text-sm font-semibold tracking-[0.25em]"
        >
         PARAS <span className="text-purple-400">.</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-white/50 transition hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="/resume.pdf"
          download
          className="hidden rounded-full bg-white px-4 py-2 text-xs font-medium text-black transition hover:bg-white/80 md:block"
        >
          Resume
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>

      </div>

      {open && (
        <div className="mx-4 mt-2 rounded-2xl border border-white/10 bg-black/90 p-6 backdrop-blur-xl md:hidden">

          <div className="flex flex-col gap-5">

            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-white/70"
              >
                {link.label}
              </a>
            ))}

            <a
              href="/resume.pdf"
              download
              className="rounded-full bg-white px-5 py-3 text-center text-sm text-black"
            >
              Download Resume
            </a>

          </div>

        </div>
      )}
    </motion.header>
  );
}