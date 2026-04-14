"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { certificates } from "@/data/certificates";

function CertCard({ cert, index }: { cert: typeof certificates[0]; index: number }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative h-72"
      style={{ perspective: "1000px" }}
    >
      <motion.div
        className="relative w-full h-full"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* ── FRONT ── */}
        <div
          className="absolute inset-0 rounded-2xl overflow-hidden"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            pointerEvents: flipped ? "none" : "auto",
            background: "rgba(255,255,255,0.025)",
            border: `1px solid ${cert.color}30`,
          }}
        >
          {/* top accent line */}
          <div className="absolute top-0 inset-x-0 h-[2px] rounded-t-2xl"
            style={{ background: `linear-gradient(90deg, transparent, ${cert.color}, transparent)` }} />

          {/* glow blob */}
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: `radial-gradient(circle at 30% 25%, ${cert.color}18, transparent 65%)` }} />

          <div className="relative z-10 p-6 h-full flex flex-col justify-between">
            {/* top row */}
            <div className="flex items-start justify-between gap-2">
              <span className="text-4xl leading-none">{cert.icon}</span>
              <div className="flex flex-col items-end gap-1.5">
                <span className="text-xs font-mono px-2 py-1 rounded-md text-slate-400"
                  style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  {cert.date}
                </span>
                {cert.grade && (
                  <span className="text-xs font-mono font-bold px-2 py-1 rounded-md"
                    style={{ background: `${cert.color}20`, color: cert.color, border: `1px solid ${cert.color}40` }}>
                    Grade: {cert.grade}
                  </span>
                )}
              </div>
            </div>

            {/* info */}
            <div>
              <h3 className="font-display font-bold text-base text-white mb-1 leading-snug">{cert.title}</h3>
              <p className="text-xs font-medium mb-3" style={{ color: cert.color }}>{cert.issuer}</p>
              <div className="flex flex-wrap gap-1.5">
                {cert.skills.slice(0, 3).map((s) => (
                  <span key={s} className="text-[10px] px-2 py-0.5 rounded-md font-mono text-slate-400"
                    style={{ background: `${cert.color}12`, border: `1px solid ${cert.color}22` }}>
                    {s}
                  </span>
                ))}
                {cert.skills.length > 3 && (
                  <span className="text-[10px] px-2 py-0.5 rounded-md font-mono text-slate-600">
                    +{cert.skills.length - 3}
                  </span>
                )}
              </div>
            </div>

            {/* flip hint */}
            <button
              type="button"
              onClick={() => setFlipped(true)}
              className="flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-400 transition-colors w-fit"
            >
              <span>Details</span>
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* ── BACK ── */}
        <div
          className="absolute inset-0 rounded-2xl overflow-hidden"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            pointerEvents: flipped ? "auto" : "none",
            background: "rgba(255,255,255,0.03)",
            border: `1px solid ${cert.color}40`,
          }}
        >
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: `radial-gradient(circle at 70% 70%, ${cert.color}14, transparent 60%)` }} />

          <div className="relative z-10 p-6 h-full flex flex-col">
            {/* header row */}
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-display font-semibold text-sm text-white leading-snug pr-2">{cert.title}</h4>
              <button
                type="button"
                onClick={() => setFlipped(false)}
                className="shrink-0 p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-white/5 transition-colors"
                aria-label="Flip back"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed flex-1">{cert.description}</p>

            {/* PDF button — window.open is the most reliable cross-browser approach */}
            {cert.pdfUrl && (
              <button
                type="button"
                onClick={() => window.open(cert.pdfUrl, "_blank", "noopener,noreferrer")}
                className="mt-3 flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium w-full justify-center transition-all hover:opacity-90"
                style={{ background: `${cert.color}18`, color: cert.color, border: `1px solid ${cert.color}35` }}
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                </svg>
                View Certificate PDF
              </button>
            )}

            <div className="flex flex-wrap gap-1.5 mt-3">
              {cert.skills.map((s) => (
                <span key={s} className="text-[10px] px-2 py-0.5 rounded-md font-mono text-slate-500"
                  style={{ background: `${cert.color}10`, border: `1px solid ${cert.color}20` }}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Certificates() {
  const sectionRef = useRef(null);
  const isInView   = useInView(sectionRef, { once: true, margin: "-80px" });

  const fade    = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
  const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

  return (
    <section id="certificates" className="relative py-32 overflow-hidden" ref={sectionRef}>
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(251,191,36,0.05)_0%,transparent_70%)]" />
      <div className="absolute top-0 inset-x-0 h-px pointer-events-none bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <motion.div variants={stagger} initial="hidden" animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16">
          <motion.div variants={fade}>
            <span className="inline-block px-3 py-1 text-xs font-mono text-amber-400 border border-amber-500/30 rounded-full mb-4 bg-amber-500/5">
              04 / Certificates
            </span>
          </motion.div>
          <motion.h2 variants={fade} className="font-display font-bold text-4xl md:text-5xl text-white mb-4">
            Education &amp; Certs
          </motion.h2>
          <motion.div variants={fade}
            className="w-20 h-1 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full mx-auto mb-6" />
          <motion.p variants={fade} className="text-slate-400 max-w-xl mx-auto">
            Academic credentials and professional certifications.
            Click any card to flip it and see full details + download the certificate.
          </motion.p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {certificates.map((cert, i) => (
            <CertCard key={cert.id} cert={cert} index={i} />
          ))}
        </div>

        {/* Degree highlight banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="mt-12 p-8 rounded-2xl relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, rgba(129,140,248,0.05), rgba(34,211,238,0.05))", border: "1px solid rgba(129,140,248,0.15)" }}
        >
          <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0"
              style={{ background: "rgba(129,140,248,0.12)", border: "1px solid rgba(129,140,248,0.25)" }}>
              🎓
            </div>
            <div className="flex-1">
              <h3 className="font-display font-bold text-xl text-white mb-1">
                Bachelor of Science in Computer Science
              </h3>
              <p className="text-indigo-400 font-medium text-sm mb-2">Graduated 2026</p>
              <p className="text-slate-400 text-sm leading-relaxed">
                Comprehensive CS degree covering algorithms, data structures, distributed systems,
                operating systems, computer networks, software engineering, AI, and advanced
                programming paradigms.
              </p>
            </div>
            <div className="shrink-0 text-center">
              <div className="font-display font-bold text-3xl gradient-text">B.Sc.</div>
              <div className="text-xs text-slate-500 mt-1">Computer Science</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
