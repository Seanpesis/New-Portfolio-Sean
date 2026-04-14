"use client";

import { useRef, useState, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { projects, categories, type Project, type ProjectCategory } from "@/data/projects";

/** Convert a share URL to an embeddable src string, or null if unknown. */
function getEmbedSrc(url: string): string | null {
  // Streamable: https://streamable.com/abc123 → https://streamable.com/e/abc123
  const streamable = url.match(/streamable\.com\/([A-Za-z0-9]+)$/);
  if (streamable) return `https://streamable.com/e/${streamable[1]}`;

  // Loom: https://www.loom.com/share/xxxx → https://www.loom.com/embed/xxxx
  const loom = url.match(/loom\.com\/share\/([a-f0-9]+)/);
  if (loom) return `https://www.loom.com/embed/${loom[1]}`;

  // Kapwing: https://www.kapwing.com/videos/xxxx → https://www.kapwing.com/e/xxxx
  const kapwing = url.match(/kapwing\.com\/videos\/([a-f0-9]+)/);
  if (kapwing) return `https://www.kapwing.com/e/${kapwing[1]}`;

  // Local file
  if (/\.(mp4|webm|ogg)$/i.test(url)) return url;

  return null;
}

function VideoPlayer({ url }: { url: string }) {
  const embedSrc = getEmbedSrc(url);
  if (!embedSrc) return null;

  // Local video file
  if (/\.(mp4|webm|ogg)$/i.test(embedSrc)) {
    return (
      <video
        src={embedSrc}
        controls
        className="w-full rounded-xl bg-black"
        style={{ maxHeight: 320 }}
      />
    );
  }

  // Iframe embed
  return (
    <div className="relative w-full rounded-xl overflow-hidden bg-black" style={{ paddingTop: "56.25%" }}>
      <iframe
        src={embedSrc}
        className="absolute inset-0 w-full h-full"
        allow="autoplay; fullscreen; picture-in-picture"
        allowFullScreen
        title="Project demo video"
        style={{ border: "none" }}
      />
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -14;
    setTilt({ x, y });
  }, []);

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <>
      <motion.div
        ref={cardRef}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20, scale: 0.95 }}
        transition={{ delay: index * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{
          transform: `perspective(1000px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
          transformStyle: "preserve-3d",
          transition: isHovered ? "transform 0.1s ease" : "transform 0.5s ease",
        }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        className="group relative rounded-2xl overflow-hidden glass border border-white/5 hover:border-white/10 transition-all duration-500"
      >
        {/* Featured badge */}
        {project.featured && (
          <div className="absolute top-3 left-3 z-20 px-2 py-1 rounded-md text-[10px] font-mono font-semibold text-amber-400 bg-amber-500/10 border border-amber-500/20">
            ★ Featured
          </div>
        )}

        {/* Image / Preview area */}
        <div className="relative h-48 overflow-hidden bg-gradient-to-br from-[#0d0d2b] to-[#08081c]">
          <div
            className="absolute inset-0 opacity-30 pointer-events-none"
            style={{ background: `radial-gradient(circle at 50% 50%, ${project.color}40, transparent 70%)` }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.image}
            alt={project.title}
            className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-500"
            onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
          />
          {/* Fallback icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="text-5xl group-hover:scale-110 transition-transform duration-300 drop-shadow-2xl"
              style={{ filter: `drop-shadow(0 0 16px ${project.color}80)` }}
            >
              {project.icon}
            </div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#04040f] via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="p-5" style={{ transform: "translateZ(20px)" }}>
          <h3 className="font-display font-bold text-lg text-white mb-2 group-hover:text-indigo-300 transition-colors">
            {project.title}
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-2">
            {project.description}
          </p>

          {/* Tech badges */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tech.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="text-[11px] px-2 py-0.5 rounded-md font-mono text-slate-400 bg-white/5 border border-white/5"
              >
                {tech}
              </span>
            ))}
            {project.tech.length > 4 && (
              <span className="text-[11px] px-2 py-0.5 rounded-md font-mono text-slate-600">
                +{project.tech.length - 4}
              </span>
            )}
          </div>

          {/* Links row */}
          <div className="flex items-center gap-2 flex-wrap">
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-slate-400 hover:text-white border border-white/5 hover:border-white/15 glass transition-all duration-200"
              onClick={(e) => e.stopPropagation()}
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              Code
            </a>
            {project.siteLink && (
              <a
                href={project.siteLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-all duration-200"
                style={{ borderColor: `${project.color}40`, background: `${project.color}15`, color: project.color, border: `1px solid ${project.color}40` }}
                onClick={(e) => e.stopPropagation()}
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                Live
              </a>
            )}
            {project.video && (
              <button
                onClick={(e) => { e.stopPropagation(); setShowModal(true); }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-purple-400 border border-purple-500/20 bg-purple-500/10 hover:bg-purple-500/20 transition-all duration-200"
              >
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Demo
              </button>
            )}
            <button
              onClick={() => setShowModal(true)}
              className="ml-auto p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-white/5 transition-all"
              title="View details"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </button>
          </div>
        </div>
      </motion.div>

      {/* Project Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[2000] flex items-center justify-center p-4 md:p-8"
            onClick={() => setShowModal(false)}
          >
            <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-2xl rounded-2xl overflow-hidden bg-[#0a0a1f] border border-white/10 max-h-[85vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal header */}
              <div className="relative h-48 bg-gradient-to-br from-[#0d0d2b] to-[#04040f]">
                <div
                  className="absolute inset-0"
                  style={{ background: `radial-gradient(circle at 40% 50%, ${project.color}30, transparent 70%)` }}
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-25"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl" style={{ filter: `drop-shadow(0 0 30px ${project.color}80)` }}>
                    {project.icon}
                  </div>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="absolute top-4 right-4 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-all"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="p-6 md:p-8 space-y-6">
                {/* Title + categories */}
                <div>
                  <h3 className="font-display font-bold text-2xl text-white">{project.title}</h3>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {project.category.map((cat) => (
                      <span key={cat} className="text-xs px-2 py-0.5 rounded-full font-mono text-slate-400 bg-white/5">
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Challenge & Solution */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-red-500/5 border border-red-500/10">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-red-400 text-lg">⚡</span>
                      <span className="text-red-400 text-xs font-mono uppercase tracking-wider">Challenge</span>
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed">{project.challenge}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-green-500/5 border border-green-500/10">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-green-400 text-lg">✓</span>
                      <span className="text-green-400 text-xs font-mono uppercase tracking-wider">Solution</span>
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed">{project.solution}</p>
                  </div>
                </div>

                {/* Inline video player */}
                {project.video && (
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-slate-500 mb-3 font-mono flex items-center gap-2">
                      <svg className="w-3.5 h-3.5 text-purple-400" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                      Demo Video
                    </h4>
                    <VideoPlayer url={project.video} />
                  </div>
                )}

                {/* Tech stack */}
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-slate-500 mb-3 font-mono">Tech Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span key={tech} className="text-sm px-3 py-1 rounded-lg font-mono text-slate-300 bg-white/5 border border-white/5">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action links */}
                <div className="flex flex-wrap gap-3">
                  <a href={project.link} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white border border-white/10 glass hover:border-white/20 transition-all">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    View Code
                  </a>
                  {project.siteLink && (
                    <a href={project.siteLink} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium"
                      style={{ background: `${project.color}20`, border: `1px solid ${project.color}40`, color: project.color }}>
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                      Live Demo
                    </a>
                  )}
                  {project.downloadLink && (
                    <a href={project.downloadLink} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-green-300 border border-green-500/30 bg-green-500/10 hover:bg-green-500/20 transition-all">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Download
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("All");

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category.includes(activeFilter));

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section id="projects" className="relative py-32 overflow-hidden" ref={sectionRef}>
      <div className="absolute inset-0 pointer-events-none bg-gradient-radial from-indigo-900/8 via-transparent to-transparent" />
      <div className="absolute top-0 left-0 right-0 h-px pointer-events-none bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants}>
            <span className="inline-block px-3 py-1 text-xs font-mono text-purple-400 border border-purple-500/30 rounded-full mb-4 bg-purple-500/5">
              03 / Projects
            </span>
          </motion.div>
          <motion.h2 variants={itemVariants} className="font-display font-bold text-4xl md:text-5xl text-white mb-4">
            Things I&apos;ve Built
          </motion.h2>
          <motion.div variants={itemVariants} className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto mb-6" />
          <motion.p variants={itemVariants} className="text-slate-400 max-w-xl mx-auto">
            From production-grade web applications to AI/CV tools, mobile apps, and DevOps pipelines —
            click any card for the full story including challenge, solution, and demo links.
          </motion.p>
        </motion.div>

        {/* Filter tabs — plain <button> elements */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveFilter(cat)}
              className="px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 focus:outline-none"
              style={
                activeFilter === cat
                  ? { background: "rgba(99,102,241,0.25)", border: "1px solid rgba(99,102,241,0.5)", color: "#a5b4fc", boxShadow: "0 0 16px rgba(99,102,241,0.2)" }
                  : { background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", color: "#94a3b8" }
              }
            >
              {cat}
              {cat !== "All" && (
                <span className="ml-1.5 text-xs opacity-60">
                  ({projects.filter((p) => p.category.includes(cat)).length})
                </span>
              )}
            </button>
          ))}
        </motion.div>

        {/* Project grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-slate-500">
            No projects in this category yet.
          </div>
        )}

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-16"
        >
          <a
            href="https://github.com/Seanpesis"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl glass border border-white/5 text-slate-300 hover:text-white hover:border-white/15 transition-all duration-300 group"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            See all {projects.length}+ projects on GitHub
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
