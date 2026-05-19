"use client";
import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { siteConfig, stats } from "@/lib/config";
import { fadeUp, staggerContainer, staggerItem, scaleIn } from "@/lib/variants";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden animated-gradient-bg"
      aria-label="Hero section"
    >
      {/* Floating background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <motion.div
          className="absolute -right-32 top-1/2 -translate-y-1/2 w-[500px] h-[500px] lg:w-[700px] lg:h-[700px]
            bg-[rgb(var(--accent-rgb))]/20 dark:bg-[rgb(var(--accent-rgb))]/10
            rounded-[60%_40%_55%_45%/50%_60%_40%_50%] blur-3xl"
          animate={{
            borderRadius: [
              "60% 40% 55% 45% / 50% 60% 40% 50%",
              "40% 60% 45% 55% / 60% 40% 60% 40%",
              "55% 45% 60% 40% / 45% 55% 45% 55%",
              "60% 40% 55% 45% / 50% 60% 40% 50%",
            ],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -left-40 bottom-1/4 w-[300px] h-[300px] lg:w-[400px] lg:h-[400px]
            bg-teal-400/10 rounded-full blur-3xl"
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.04]"
          style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgb(var(--ink)) 1px, transparent 0)", backgroundSize: "40px 40px" }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 3xl:px-16 w-full pt-24 pb-16">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 xl:gap-20 items-center">

          {/* LEFT */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-start"
          >
            {/* Available badge */}
            <motion.div variants={staggerItem} className="mb-6">
              {siteConfig.available && (
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
                  border border-[rgb(var(--border-rgb))] bg-[rgb(var(--surface))]/80
                  text-xs font-bold tracking-widest uppercase text-[rgb(var(--accent-rgb))]"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[rgb(var(--accent-rgb))] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[rgb(var(--accent-rgb))]" />
                  </span>
                  Available for Opportunities
                </span>
              )}
            </motion.div>

            {/* Headline */}
            <motion.p variants={staggerItem} className="text-sm font-mono text-[rgb(var(--ink-muted))] mb-3 tracking-wide">
              Hi there, I&apos;m
            </motion.p>
            <motion.h1
              variants={staggerItem}
              className="font-display font-bold leading-[1.05] tracking-[-0.04em] mb-4
                text-5xl sm:text-6xl lg:text-7xl xl:text-[5.5rem] 2xl:text-[6rem]"
            >
              <span className="text-[rgb(var(--ink))]">{siteConfig.name}</span>
            </motion.h1>
            <motion.div variants={staggerItem} className="mb-5">
              <span className="gradient-text font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight">
                {siteConfig.role}
              </span>
            </motion.div>

            <motion.p variants={staggerItem}
              className="text-base sm:text-lg text-[rgb(var(--ink-muted))] leading-relaxed max-w-lg mb-8"
            >
              {siteConfig.bio}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={staggerItem} className="flex flex-wrap gap-3 mb-10">
              <Button href="#projects">
                <Sparkles size={15} />
                View Projects
                <ArrowRight size={15} />
              </Button>
              <Button variant="outline" href="#contact">
                Get in Touch
              </Button>
            </motion.div>

            {/* Social links */}
            <motion.div variants={staggerItem} className="flex items-center gap-4">
              {[
                { icon: Github, href: siteConfig.github, label: "GitHub" },
                { icon: Linkedin, href: siteConfig.linkedin, label: "LinkedIn" },
                { icon: Mail, href: `mailto:${siteConfig.email}`, label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.12, y: -2 }}
                  whileTap={{ scale: 0.92 }}
                  className="w-10 h-10 rounded-full border border-[rgb(var(--border-rgb))]
                    bg-[rgb(var(--surface))]/80 flex items-center justify-center
                    text-[rgb(var(--ink-muted))] hover:text-[rgb(var(--accent-rgb))]
                    hover:border-[rgb(var(--accent-rgb))] transition-colors duration-200"
                >
                  <Icon size={17} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT — avatar + stats */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center gap-6 xl:items-end"
          >
            {/* Avatar */}
            <motion.div
              variants={scaleIn}
              custom={0.2}
              className="relative"
            >
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-64 h-72 sm:w-72 sm:h-80 lg:w-80 lg:h-96
                  bg-gradient-to-br from-[rgb(var(--surface2))] to-[rgb(var(--surface))]
                  rounded-[40%_60%_50%_50%/45%_45%_55%_55%]
                  border-2 border-[rgb(var(--border-rgb))]
                  shadow-2xl flex items-center justify-center text-8xl overflow-hidden"
              >
                {siteConfig.profileImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={siteConfig.profileImage} alt={siteConfig.name} className="w-full h-full object-cover" />
                ) : (
                  <span role="img" aria-label="Profile placeholder">👤</span>
                )}
                {/* Glow ring */}
                <div className="absolute inset-0 rounded-[inherit] ring-1 ring-[rgb(var(--accent-rgb))]/20" />
              </motion.div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, type: "spring", bounce: 0.4 }}
                className="absolute -bottom-4 -left-6 bg-[rgb(var(--surface))] border border-[rgb(var(--border-rgb))]
                  rounded-2xl px-4 py-2 shadow-xl"
              >
                <p className="text-xs text-[rgb(var(--ink-muted))] font-medium">{siteConfig.location}</p>
              </motion.div>
            </motion.div>

            {/* Stats row */}
            <motion.div
              variants={staggerContainer}
              className="flex gap-4 flex-wrap justify-center xl:justify-end"
            >
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  variants={staggerItem}
                  custom={i * 0.1}
                  whileHover={{ y: -4, scale: 1.04 }}
                  className="bg-[rgb(var(--surface))]/80 border border-[rgb(var(--border-rgb))]
                    rounded-2xl px-5 py-4 text-center shadow-sm backdrop-blur-sm min-w-[90px]"
                >
                  <p className="font-display font-extrabold text-2xl text-[rgb(var(--accent-rgb))]">{s.value}</p>
                  <p className="text-xs text-[rgb(var(--ink-muted))] mt-0.5 font-medium">{s.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 rounded-full border-2 border-[rgb(var(--border-rgb))] flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-1.5 rounded-full bg-[rgb(var(--accent-rgb))]" />
        </motion.div>
        <p className="text-[10px] tracking-widest uppercase text-[rgb(var(--ink-muted))] font-medium">Scroll</p>
      </motion.div>
    </section>
  );
}
