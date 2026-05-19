"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, X, ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/config";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { staggerContainer, staggerItem } from "@/lib/variants";

type Project = (typeof projects)[number];

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
      >
        <motion.div
          initial={{ scale: 0.88, opacity: 0, y: 24 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.88, opacity: 0, y: 24 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="relative max-w-lg w-full bg-[rgb(var(--surface))] border border-[rgb(var(--border-rgb))]
            rounded-3xl overflow-hidden shadow-2xl"
        >
          {/* Thumb */}
          <div className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center text-6xl`}>
            {project.emoji}
          </div>

          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-black/30 hover:bg-black/50
              text-white transition-colors"
            aria-label="Close modal"
          >
            <X size={16} />
          </button>

          <div className="p-6">
            <h3 className="font-display font-bold text-xl text-[rgb(var(--ink))] mb-2">{project.title}</h3>
            <p className="text-sm text-[rgb(var(--ink-muted))] leading-relaxed mb-4">{project.longDesc}</p>

            <div className="flex flex-wrap gap-2 mb-5">
              {project.tech.map((t) => (
                <span key={t} className="px-3 py-1 rounded-full text-xs font-medium
                  bg-[rgb(var(--surface2))] border border-[rgb(var(--border-rgb))]
                  text-[rgb(var(--ink-muted))]">
                  {t}
                </span>
              ))}
            </div>

            <div className="flex gap-3">
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold
                    bg-[rgb(var(--accent-rgb))] text-white hover:opacity-90 transition-opacity">
                  <ExternalLink size={13} /> Live Demo
                </a>
              )}
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold
                    border border-[rgb(var(--border-rgb))] text-[rgb(var(--ink))]
                    hover:border-[rgb(var(--accent-rgb))] hover:text-[rgb(var(--accent-rgb))] transition-colors">
                  <Github size={13} /> GitHub
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [hovered, setHovered] = useState(false);
  const [modal, setModal] = useState(false);

  return (
    <>
      <motion.article
        variants={staggerItem}
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        whileHover={{ y: -8, scale: 1.01 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="group relative bg-[rgb(var(--surface))]/60 backdrop-blur-sm
          border border-[rgb(var(--border-rgb))] rounded-3xl overflow-hidden
          cursor-pointer flex flex-col
          hover:border-[rgb(var(--accent-rgb))]/50
          hover:shadow-card-hover
          transition-all duration-300"
        onClick={() => setModal(true)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && setModal(true)}
        aria-label={`View details for ${project.title}`}
      >
        {/* Glow border */}
        <motion.div
          className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 pointer-events-none"
          style={{ background: `radial-gradient(circle at 50% 0%, rgba(var(--accent-rgb), 0.12), transparent 60%)` }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          aria-hidden="true"
        />

        {/* Thumbnail */}
        <div className={`relative h-44 sm:h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center text-5xl overflow-hidden`}>
          <motion.span
            animate={{ scale: hovered ? 1.15 : 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            role="img" aria-label={project.title}
          >
            {project.emoji}
          </motion.span>

          {/* Featured badge */}
          {project.featured && (
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider
              uppercase bg-black/25 text-white backdrop-blur-sm">
              Featured
            </span>
          )}
        </div>

        {/* Body */}
        <div className="flex flex-col flex-1 p-5">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-display font-bold text-[rgb(var(--ink))] text-lg leading-tight">
              {project.title}
            </h3>
            <motion.div
              animate={{ rotate: hovered ? 45 : 0, opacity: hovered ? 1 : 0.4 }}
              className="text-[rgb(var(--accent-rgb))] flex-shrink-0 mt-0.5"
            >
              <ArrowUpRight size={18} />
            </motion.div>
          </div>

          <p className="text-sm text-[rgb(var(--ink-muted))] leading-relaxed mb-4 flex-1">{project.desc}</p>

          {/* Tech chips */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tech.slice(0, 4).map((t) => (
              <span key={t} className="px-2.5 py-0.5 rounded-full text-[11px] font-medium
                bg-[rgb(var(--surface2))] text-[rgb(var(--ink-muted))] border border-[rgb(var(--border-rgb))]">
                {t}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex gap-3 pt-3 border-t border-[rgb(var(--border-rgb))]">
            {project.github && (
              <a
                href={project.github} target="_blank" rel="noopener noreferrer"
                aria-label="GitHub repository"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-1.5 text-xs font-semibold text-[rgb(var(--ink-muted))]
                  hover:text-[rgb(var(--accent-rgb))] transition-colors"
              >
                <Github size={13} /> Code
              </a>
            )}
            {project.live && (
              <a
                href={project.live} target="_blank" rel="noopener noreferrer"
                aria-label="Live demo"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-1.5 text-xs font-semibold text-[rgb(var(--ink-muted))]
                  hover:text-[rgb(var(--accent-rgb))] transition-colors"
              >
                <ExternalLink size={13} /> Live
              </a>
            )}
          </div>
        </div>
      </motion.article>

      {modal && <ProjectModal project={project} onClose={() => setModal(false)} />}
    </>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative py-24 lg:py-32 bg-[rgb(var(--surface))]">
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 3xl:px-16">
        <SectionHeader
          tag="Projects"
          title="Things I've Built"
          subtitle="A selection of personal and academic projects — each one a chance to explore something new."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6"
        >
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
