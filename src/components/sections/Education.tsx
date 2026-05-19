"use client";
import { motion } from "framer-motion";
import { education } from "@/lib/config";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { staggerContainer, staggerItem } from "@/lib/variants";

export function Education() {
  return (
    <section id="education" className="relative py-24 lg:py-32 bg-[rgb(var(--surface))]">
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 3xl:px-16">
        <SectionHeader
          tag="Education"
          title="My Academic Path"
          subtitle="The foundation that brought me here."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5"
        >
          {education.map((edu) => (
            <motion.div
              key={edu.degree}
              variants={staggerItem}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="p-5 rounded-2xl border border-[rgb(var(--border-rgb))]
                bg-[rgb(var(--bg))] hover:border-[rgb(var(--accent-rgb))]/60
                hover:shadow-lg transition-all duration-300 group"
            >
              <div className="w-11 h-11 rounded-xl bg-[rgb(var(--accent-rgb))]/10
                border border-[rgb(var(--accent-rgb))]/20
                flex items-center justify-center text-xl mb-4
                group-hover:bg-[rgb(var(--accent-rgb))]/15 transition-colors">
                <span role="img" aria-label={edu.degree}>{edu.icon}</span>
              </div>
              <h3 className="font-display font-bold text-sm text-[rgb(var(--ink))] mb-1 leading-snug">
                {edu.degree}
              </h3>
              <p className="text-xs font-semibold text-[rgb(var(--accent-rgb))] mb-1">{edu.institution}</p>
              <p className="text-xs text-[rgb(var(--ink-muted))] font-mono mb-2">{edu.period}</p>
              <p className="text-xs text-[rgb(var(--ink-muted))] leading-relaxed">{edu.detail}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
