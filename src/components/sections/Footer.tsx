"use client";

import { motion } from "framer-motion";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative py-12 border-t border-white/5">
      <div className="absolute inset-0 bg-gradient-to-t from-[#02020a] to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="font-display font-bold text-xl"
          >
            <span className="gradient-text">Sean</span>
            <span className="text-slate-600">.</span>
          </motion.div>

          {/* Copyright */}
          <p className="text-slate-600 text-sm text-center">
            © {year} Sean Pesis. Built with{" "}
            <span className="text-slate-500">Next.js</span>,{" "}
            <span className="text-slate-500">Tailwind CSS</span> &amp;{" "}
            <span className="text-slate-500">Framer Motion</span>.
          </p>

          {/* Social mini links */}
          <div className="flex items-center gap-3">
            {[
              { href: "https://github.com/Seanpesis", label: "GitHub" },
              { href: "https://www.linkedin.com/in/sean-pesis-28b3b0225/", label: "LinkedIn" },
              { href: "mailto:sean.pesis1@gmail.com", label: "Email" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="text-slate-600 hover:text-slate-300 text-xs transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Back to top */}
        <div className="flex justify-center mt-8">
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex flex-col items-center gap-1 text-slate-600 hover:text-slate-400 transition-colors"
            whileHover={{ y: -2 }}
          >
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-8 h-8 rounded-full border border-white/5 group-hover:border-white/10 flex items-center justify-center transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
              </svg>
            </motion.div>
            <span className="text-xs">Back to top</span>
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
