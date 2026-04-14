"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { useRef } from "react";

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/Seanpesis",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sean-pesis-28b3b0225/",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:sean.pesis1@gmail.com",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
      </svg>
    ),
  },
];

const heroStats = [
  { value: "17+", label: "Projects"        },
  { value: "30+", label: "Technologies"    },
  { value: "B.Sc.", label: "Comp. Science" },
  { value: "99",   label: "Top Grade"      },
];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y       = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const fade    = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } };
  const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } } };

  return (
    <section ref={ref} id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-grid">

      {/* Animated glow orbs */}
      <motion.div animate={{ scale: [1,1.2,1], opacity: [0.12,0.25,0.12] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(99,102,241,0.15), transparent 70%)", filter: "blur(80px)" }} />
      <motion.div animate={{ scale: [1.2,1,1.2], opacity: [0.08,0.18,0.08] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(34,211,238,0.12), transparent 70%)", filter: "blur(80px)" }} />
      <motion.div animate={{ scale: [1,1.3,1], opacity: [0.06,0.14,0.06] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        className="absolute top-1/2 right-1/3 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(192,132,252,0.1), transparent 70%)", filter: "blur(60px)" }} />

      {/* Floating decorative shapes */}
      {[...Array(5)].map((_, i) => (
        <motion.div key={i}
          className="absolute pointer-events-none"
          style={{
            width:  36 + i * 18,
            height: 36 + i * 18,
            left: `${8 + i * 16}%`,
            top:  `${12 + (i % 3) * 24}%`,
            border: "1px solid rgba(129,140,248,0.08)",
            borderRadius: "12px",
          }}
          animate={{ rotate: [0, 360], y: [0, -18, 0], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 8 + i * 2, repeat: Infinity, ease: "easeInOut", delay: i * 1.2 }}
        />
      ))}

      {/* Content */}
      <motion.div style={{ y, opacity, pointerEvents: "auto" }}
        className="relative z-10 max-w-5xl mx-auto px-6 pt-20 text-center">

        <motion.div variants={stagger} initial="hidden" animate="visible">

          {/* Available badge */}
          <motion.div variants={fade} className="flex justify-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm text-green-400"
              style={{ background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.2)" }}>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
              </span>
              Available for opportunities
            </div>
          </motion.div>

          {/* Name */}
          <motion.h1 variants={fade}
            className="font-display font-bold text-6xl md:text-8xl lg:text-[104px] tracking-tight leading-none mb-4">
            <span className="text-white">Sean</span>
            <br />
            <span className="gradient-text">Pesis</span>
          </motion.h1>

          {/* Typewriter role */}
          <motion.div variants={fade} className="mb-6 h-10 flex items-center justify-center">
            <span className="font-mono text-xl md:text-2xl text-cyan-400">
              {"< "}
              <TypeAnimation
                sequence={[
                  "Full-Stack Engineer",    2000,
                  "Backend Architect",      2000,
                  "B.Sc. Computer Science", 2000,
                  "Problem Solver",         2000,
                  "Open Source Builder",    2000,
                ]}
                wrapper="span"
                cursor={true}
                repeat={Infinity}
                className="text-white"
              />
              {" />"}
            </span>
          </motion.div>

          {/* Bio */}
          <motion.p variants={fade}
            className="max-w-2xl mx-auto text-slate-400 text-lg leading-relaxed mb-10">
            Building{" "}
            <span className="text-indigo-400 font-medium">performant, scalable systems</span>{" "}
            and{" "}
            <span className="text-cyan-400 font-medium">clean, maintainable codebases</span>.
            Specialized in full-stack development, distributed systems, and modern web architecture.
          </motion.p>

          {/* CTA buttons — plain HTML elements, motion only on wrapping div */}
          <motion.div variants={fade} className="flex flex-wrap items-center justify-center gap-4 mb-10">
            <button
              type="button"
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              className="relative px-8 py-4 rounded-xl font-semibold text-white overflow-hidden transition-opacity hover:opacity-90"
              style={{ background: "linear-gradient(135deg, #6366f1, #06b6d4)", boxShadow: "0 0 30px rgba(99,102,241,0.35)" }}
            >
              View My Work
              <svg className="inline ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </button>

            <a href="/cv/Sean_Pesis_CV.pdf" download
              className="flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-white transition-all hover:opacity-90"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.12)" }}>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
              </svg>
              Download CV
            </a>
          </motion.div>

          {/* Social links — plain <a> */}
          <motion.div variants={fade} className="flex items-center justify-center gap-3 mb-16">
            {socials.map((s) => (
              <a key={s.label}
                href={s.href}
                target={s.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={s.label}
                className="p-3 rounded-xl text-slate-400 hover:text-white transition-all duration-200 hover:scale-110"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                {s.icon}
              </a>
            ))}
          </motion.div>

          {/* Stats */}
          <motion.div variants={fade}
            className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {heroStats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display font-bold text-3xl gradient-text">{stat.value}</div>
                <div className="text-slate-500 text-xs mt-1 tracking-wide">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none">
        <span className="text-slate-600 text-[10px] tracking-widest uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 rounded-full border border-slate-700 flex items-start justify-center pt-1.5">
          <div className="w-1 h-2 bg-indigo-400 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
