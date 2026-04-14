"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: 17, suffix: "+", label: "Projects Built" },
  { value: 5,  suffix: "+", label: "Tech Domains"   },
  { value: 30, suffix: "+", label: "Technologies"   },
  { value: 99, suffix: "",  label: "Top Grade (JS)"  },
];

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / 60;
    const id = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(id); }
      else setCount(Math.floor(start));
    }, 25);
    return () => clearInterval(id);
  }, [inView, target]);

  return (
    <div ref={ref} className="font-display font-bold text-4xl gradient-text">
      {count}{suffix}
    </div>
  );
}

const traits = [
  { icon: "🚀", label: "Performance-first",  desc: "Obsessed with speed & scalability"    },
  { icon: "🧩", label: "Systems Thinker",    desc: "Distributed & clean architecture"     },
  { icon: "🎨", label: "Clean Code",         desc: "Readable, maintainable, elegant"      },
  { icon: "🔐", label: "Security-aware",     desc: "DevSecOps principles in every project" },
];

export default function About() {
  const sectionRef = useRef(null);
  const isInView   = useInView(sectionRef, { once: true, margin: "-100px" });

  const fade = {
    hidden:  { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22,1,0.36,1] } },
  };
  const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

  return (
    <section id="about" className="relative py-32 overflow-hidden" ref={sectionRef}>
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(192,132,252,0.06)_0%,transparent_70%)]" />
      <div className="absolute top-0 inset-x-0 h-px pointer-events-none bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div variants={stagger} initial="hidden" animate={isInView ? "visible" : "hidden"}
          className="text-center mb-20">
          <motion.div variants={fade}>
            <span className="inline-block px-3 py-1 text-xs font-mono text-cyan-400 border border-cyan-500/30 rounded-full mb-4 bg-cyan-500/5">
              01 / About
            </span>
          </motion.div>
          <motion.h2 variants={fade} className="font-display font-bold text-4xl md:text-5xl text-white mb-4">
            Who I Am
          </motion.h2>
          <motion.div variants={fade} className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-full mx-auto" />
        </motion.div>

        {/* Main grid */}
        <motion.div variants={stagger} initial="hidden" animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* ── Photo column ── */}
          <motion.div variants={fade} className="flex justify-center">
            <div className="relative">
              {/* Outer glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/30 to-cyan-600/20 rounded-3xl blur-3xl scale-110 pointer-events-none" />

              {/* Photo frame */}
              <div className="relative w-64 h-80 md:w-72 md:h-96 rounded-3xl overflow-hidden"
                style={{ border: "2px solid rgba(129,140,248,0.3)", background: "#0a0a1f" }}>

                {/* Actual photo — add /images/profile.jpg to public folder */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/profile.jpg"
                  alt="Sean Pesis"
                  className="w-full h-full object-cover object-top"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                />


                {/* Gradient bottom overlay */}
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#04040f] to-transparent pointer-events-none" />
              </div>

              {/* Floating badge — tech */}
              <motion.div animate={{ y: [0,-8,0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-3 -right-4 px-3 py-1.5 rounded-xl text-xs font-mono text-indigo-300 pointer-events-none"
                style={{ background: "rgba(129,140,248,0.12)", border: "1px solid rgba(129,140,248,0.25)" }}>
                &lt;FullStack /&gt;
              </motion.div>

              {/* Floating badge — degree */}
              <motion.div animate={{ y: [0,-10,0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-3 -left-4 px-3 py-1.5 rounded-xl text-xs font-mono text-cyan-300 pointer-events-none"
                style={{ background: "rgba(34,211,238,0.10)", border: "1px solid rgba(34,211,238,0.25)" }}>
                B.Sc. CS 🎓
              </motion.div>
            </div>
          </motion.div>

          {/* ── Bio column ── */}
          <motion.div variants={fade} className="space-y-6">
            <div className="space-y-4">
              <p className="text-slate-300 text-lg leading-relaxed">
                Hey! I&apos;m <span className="text-white font-semibold">Sean Pesis</span>, a{" "}
                <span className="gradient-text font-semibold">Full-Stack Engineer</span> with a
                freshly earned B.Sc. in Computer Science. I love building things that are not just
                functional, but <span className="text-indigo-400 font-medium">beautifully engineered</span>.
              </p>
              <p className="text-slate-400 leading-relaxed">
                From real-time distributed systems to polished web apps, I enjoy tackling complex
                challenges with clean, scalable solutions. My background spans backend architecture,
                cloud infrastructure, mobile development, computer vision, and cybersecurity.
              </p>
              <p className="text-slate-400 leading-relaxed">
                When I&apos;m not coding I&apos;m exploring new tech, building side projects, and
                always looking for the next interesting problem to solve.
              </p>
            </div>

            {/* Trait chips */}
            <div className="grid grid-cols-2 gap-3">
              {traits.map((t, i) => (
                <motion.div key={t.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="p-4 rounded-xl card-hover"
                  style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                  <div className="text-xl mb-1">{t.icon}</div>
                  <div className="text-white text-sm font-semibold">{t.label}</div>
                  <div className="text-slate-500 text-xs mt-0.5">{t.desc}</div>
                </motion.div>
              ))}
            </div>

            {/* Social links — plain <a> tags, never motion.a */}
            <div className="flex gap-3 pt-2 flex-wrap">
              <a href="https://github.com/Seanpesis" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:text-white transition-colors"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }}>
                <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/sean-pesis-28b3b0225/" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:text-white transition-colors"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }}>
                <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
                LinkedIn
              </a>
              <a href="mailto:sean.pesis1@gmail.com"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:text-white transition-colors"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }}>
                <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                Email
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Stats row */}
        <motion.div variants={stagger} initial="hidden" animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-24">
          {stats.map((s) => (
            <motion.div key={s.label} variants={fade}
              className="text-center p-6 rounded-2xl card-hover"
              style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>
              <AnimatedNumber target={s.value} suffix={s.suffix} />
              <div className="text-slate-500 text-sm mt-2">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
