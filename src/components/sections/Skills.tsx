"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { skillCategories, techBelt } from "@/data/skills";

export default function Skills() {
  const sectionRef = useRef(null);
  const isInView   = useInView(sectionRef, { once: true, margin: "-80px" });
  const [active, setActive] = useState(0);

  const fade    = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22,1,0.36,1] } } };
  const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.07 } } };

  const beltDouble = [...techBelt, ...techBelt];

  return (
    <section id="skills" className="relative py-32 overflow-hidden" ref={sectionRef}>
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.05)_0%,transparent_70%)]" />
      <div className="absolute top-0 inset-x-0 h-px pointer-events-none bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px pointer-events-none bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <motion.div variants={stagger} initial="hidden" animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16">
          <motion.div variants={fade}>
            <span className="inline-block px-3 py-1 text-xs font-mono text-indigo-400 border border-indigo-500/30 rounded-full mb-4 bg-indigo-500/5">
              02 / Skills
            </span>
          </motion.div>
          <motion.h2 variants={fade} className="font-display font-bold text-4xl md:text-5xl text-white mb-4">
            Tech Arsenal
          </motion.h2>
          <motion.div variants={fade} className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full mx-auto mb-6" />
          <motion.p variants={fade} className="text-slate-400 max-w-xl mx-auto">
            A comprehensive toolkit spanning frontend, backend, cloud infrastructure, and everything in between.
          </motion.p>
        </motion.div>

        {/* Category tabs — plain <button> elements, NEVER motion.button */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-10">
          {skillCategories.map((cat, i) => (
            <button
              key={cat.title}
              type="button"
              onClick={() => setActive(i)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 focus:outline-none"
              style={
                active === i
                  ? { background: `${cat.color}18`, border: `1px solid ${cat.color}50`, color: cat.color, boxShadow: `0 0 16px ${cat.color}25` }
                  : { background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", color: "#94a3b8" }
              }
            >
              <span>{cat.icon}</span>
              {cat.title}
            </button>
          ))}
        </motion.div>

        {/* Skill cards for active category */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-20 min-h-[320px]">
          {skillCategories[active].skills.map((skill, i) => (
            <motion.div
              key={`${active}-${skill.name}`}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05, duration: 0.45 }}
              className="p-4 rounded-xl card-hover"
              style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold font-mono shrink-0"
                    style={{ background: `${skill.color}18`, color: skill.color, border: `1px solid ${skill.color}30` }}>
                    {skill.icon}
                  </div>
                  <span className="text-slate-200 font-medium text-sm">{skill.name}</span>
                </div>
                <span className="text-xs font-mono text-slate-500">{skill.level}%</span>
              </div>
              <div className="skill-bar">
                <motion.div
                  className="skill-bar-fill"
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.level}%` }}
                  transition={{ delay: i * 0.05 + 0.2, duration: 1.1, ease: [0.22,1,0.36,1] }}
                  style={{ background: `linear-gradient(90deg, ${skill.color}70, ${skill.color})` }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* All domains overview */}
        <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}>
          <h3 className="text-center text-lg font-display font-semibold text-slate-400 mb-6">
            All Domains at a Glance
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-16">
            {skillCategories.map((cat) => (
              <div key={cat.title} className="p-4 rounded-xl"
                style={{ background: "rgba(255,255,255,0.02)", border: `1px solid rgba(255,255,255,0.05)`, borderTop: `2px solid ${cat.color}40` }}>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-base">{cat.icon}</span>
                  <span className="text-xs font-medium" style={{ color: cat.color }}>{cat.title}</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {cat.skills.slice(0, 5).map((s) => (
                    <span key={s.name} className="text-[10px] px-1.5 py-0.5 rounded text-slate-500"
                      style={{ background: `${s.color}10` }}>{s.name}</span>
                  ))}
                  {cat.skills.length > 5 && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded text-slate-600">+{cat.skills.length - 5}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Infinite scrolling tech belt */}
        <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
          className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#04040f] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#04040f] to-transparent z-10 pointer-events-none" />
          <div className="flex overflow-hidden">
            <div className="tech-belt-inner flex gap-3 shrink-0">
              {beltDouble.map((tech, i) => (
                <div key={`${tech}-${i}`}
                  className="shrink-0 px-4 py-2 rounded-lg text-slate-400 text-sm font-mono whitespace-nowrap transition-colors"
                  style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
