"use client";
import { motion } from "framer-motion";
import { skills } from "@/lib/config";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { staggerContainer, staggerItem } from "@/lib/variants";

// Only these specific skills get the accent highlight
const accentSkills = new Set([
  "Python", "SQL", "Power BI", "Databricks Certified",
  "Delta Lake", "Hypothesis Testing", "Regression Analysis", "Pandas", "Tableau","SQL Queries", "Data Cleaning",
  "Attention to Detail", "Problem Solving",
]);

export function Skills() {
  return (
    <section id="skills" className="relative py-24 lg:py-32 bg-[rgb(var(--bg))]">
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 3xl:px-16">
        <SectionHeader
          tag="Skills"
          title="What I Work With"
          subtitle="Tools, technologies, and capabilities I've built up so far."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-10"
        >
          {Object.entries(skills).map(([group, items]) => (
            <motion.div key={group} variants={staggerItem} className="space-y-3">
              <h3 className="text-[11px] font-bold tracking-[0.18em] uppercase
                text-[rgb(var(--ink-muted))] font-mono border-b border-[rgb(var(--border-rgb))]
                pb-2 mb-4">
                {group}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => {
                  const isAccent = accentSkills.has(skill);
                  return (
                    <motion.span
                      key={skill}
                      whileHover={{ y: -3, scale: 1.06 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ type: "spring", stiffness: 400, damping: 20 }}
                      className={`skill-chip px-3.5 py-1.5 rounded-full text-xs font-semibold
                        border cursor-default select-none transition-all duration-200
                        ${isAccent
                          ? "bg-[rgb(var(--accent-rgb))]/10 border-[rgb(var(--accent-rgb))]/40 text-[rgb(var(--accent-rgb))]"
                          : "bg-[rgb(var(--surface))] border-[rgb(var(--border-rgb))] text-[rgb(var(--ink-muted))]"
                        }`}
                    >
                      {skill}
                    </motion.span>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}