"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const socials = [
  {
    label: "GitHub",
    value: "@Seanpesis",
    href: "https://github.com/Seanpesis",
    color: "#6e7681",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    value: "Sean Pesis",
    href: "https://www.linkedin.com/in/sean-pesis-28b3b0225/",
    color: "#0a66c2",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
      </svg>
    ),
  },
  {
    label: "Email",
    value: "sean.pesis1@gmail.com",
    href: "mailto:sean.pesis1@gmail.com",
    color: "#ea4335",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
];

export default function Contact() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    await new Promise((r) => setTimeout(r, 1500));
    setSending(false);
    setSubmitted(true);
    setFormState({ name: "", email: "", message: "" });
  };

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="contact" className="relative py-32 overflow-hidden" ref={sectionRef}>
      <div className="absolute inset-0 pointer-events-none bg-gradient-radial from-pink-900/8 via-transparent to-transparent" />
      <div className="absolute top-0 left-0 right-0 h-px pointer-events-none bg-gradient-to-r from-transparent via-pink-500/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants}>
            <span className="inline-block px-3 py-1 text-xs font-mono text-pink-400 border border-pink-500/30 rounded-full mb-4 bg-pink-500/5">
              05 / Contact
            </span>
          </motion.div>
          <motion.h2 variants={itemVariants} className="font-display font-bold text-4xl md:text-5xl text-white mb-4">
            Let&apos;s Connect
          </motion.h2>
          <motion.div variants={itemVariants} className="w-20 h-1 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full mx-auto mb-6" />
          <motion.p variants={itemVariants} className="text-slate-400 max-w-xl mx-auto">
            Open to new opportunities, collaborations, and interesting conversations.
            Drop me a message or connect on any platform below!
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Contact info */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="space-y-8"
          >
            <motion.div variants={itemVariants}>
              <h3 className="font-display font-bold text-2xl text-white mb-2">Get in touch</h3>
              <p className="text-slate-400 leading-relaxed">
                I&apos;m actively looking for challenging full-stack or backend roles. If you have
                an interesting project, want to collaborate, or just want to chat about tech —
                I&apos;d love to hear from you.
              </p>
            </motion.div>

            {/* Social links */}
            {/* Social links — plain <a> tags */}
            <motion.div variants={itemVariants} className="space-y-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 p-4 rounded-2xl transition-all duration-200 hover:translate-x-1"
                  style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)" }}
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: `${social.color}18`, color: social.color }}>
                    {social.icon}
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-mono">{social.label}</div>
                    <div className="text-slate-200 text-sm font-medium group-hover:text-white transition-colors">{social.value}</div>
                  </div>
                  <svg className="w-4 h-4 text-slate-600 ml-auto group-hover:text-slate-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                  </svg>
                </a>
              ))}
            </motion.div>

            {/* Download CV */}
            <motion.div variants={itemVariants}>
              <a
                href="/cv/Sean_Pesis_CV.pdf"
                download
                className="group flex items-center gap-3 px-6 py-4 rounded-2xl text-white border border-indigo-500/30 bg-indigo-500/10 hover:bg-indigo-500/20 transition-all duration-300 w-full justify-center"
              >
                <svg className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <span className="font-semibold">Download My CV</span>
                <span className="text-sm text-indigo-400">.PDF</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Right: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            {submitted ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="p-10 rounded-2xl glass border border-green-500/20 text-center"
              >
                <div className="text-5xl mb-4">🎉</div>
                <h3 className="font-display font-bold text-xl text-white mb-2">Message Sent!</h3>
                <p className="text-slate-400">Thanks for reaching out. I&apos;ll get back to you soon!</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 px-6 py-2.5 rounded-xl text-sm text-slate-400 hover:text-white border border-white/10 hover:border-white/20 transition-all"
                >
                  Send another
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="p-8 rounded-2xl glass border border-white/5 space-y-5"
              >
                {/* Name */}
                <div className="relative">
                  <label
                    className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                      focusedField === "name" || formState.name
                        ? "top-2 text-xs text-indigo-400"
                        : "top-1/2 -translate-y-1/2 text-slate-500"
                    }`}
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    onFocus={() => setFocusedField("name")}
                    onBlur={() => setFocusedField(null)}
                    className="w-full bg-white/5 border rounded-xl px-4 pt-6 pb-2 text-white text-sm focus:outline-none transition-colors"
                    style={{
                      borderColor: focusedField === "name" ? "rgba(129,140,248,0.4)" : "rgba(255,255,255,0.06)",
                    }}
                    required
                  />
                </div>

                {/* Email */}
                <div className="relative">
                  <label
                    className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                      focusedField === "email" || formState.email
                        ? "top-2 text-xs text-indigo-400"
                        : "top-1/2 -translate-y-1/2 text-slate-500"
                    }`}
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    onFocus={() => setFocusedField("email")}
                    onBlur={() => setFocusedField(null)}
                    className="w-full bg-white/5 border rounded-xl px-4 pt-6 pb-2 text-white text-sm focus:outline-none transition-colors"
                    style={{
                      borderColor: focusedField === "email" ? "rgba(129,140,248,0.4)" : "rgba(255,255,255,0.06)",
                    }}
                    required
                  />
                </div>

                {/* Message */}
                <div className="relative">
                  <label
                    className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                      focusedField === "message" || formState.message
                        ? "top-3 text-xs text-indigo-400"
                        : "top-4 text-slate-500"
                    }`}
                  >
                    Your Message
                  </label>
                  <textarea
                    rows={5}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    onFocus={() => setFocusedField("message")}
                    onBlur={() => setFocusedField(null)}
                    className="w-full bg-white/5 border rounded-xl px-4 pt-7 pb-3 text-white text-sm focus:outline-none transition-colors resize-none"
                    style={{
                      borderColor: focusedField === "message" ? "rgba(129,140,248,0.4)" : "rgba(255,255,255,0.06)",
                    }}
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full py-4 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-opacity hover:opacity-90 disabled:opacity-60"
                  style={{ background: "linear-gradient(135deg, #6366f1, #9333ea)", boxShadow: "0 0 24px rgba(99,102,241,0.3)" }}
                >
                  {sending ? (
                    <>
                      <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
                      </svg>
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
