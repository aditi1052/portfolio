"use client";
import { motion } from "framer-motion";
import { experiences } from "@/lib/config";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { staggerContainer, staggerItem } from "@/lib/variants";
import { Briefcase } from "lucide-react";

export function Experience() {
  return (
    <section id="experience" className="relative py-24 lg:py-32 bg-[rgb(var(--bg))]">
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 3xl:px-16">
        <SectionHeader
          tag="Experience"
          title="Where I've Worked"
          subtitle="Internships, projects, and roles that shaped how I think and build."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="relative"
        >
          {/* Vertical line */}
          <div className="absolute left-[120px] sm:left-[160px] top-0 bottom-0 w-px bg-[rgb(var(--border-rgb))] hidden md:block" aria-hidden="true" />

          <div className="flex flex-col gap-0 divide-y divide-[rgb(var(--border-rgb))]">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                whileHover={{ x: 4 }}
                className="grid grid-cols-1 md:grid-cols-[180px_1fr] lg:grid-cols-[200px_1fr] gap-6 py-10 relative group"
              >
                {/* Date */}
                <div className="md:pt-0.5">
                  <p className="text-xs font-mono text-[rgb(var(--ink-muted))] font-medium leading-relaxed whitespace-pre-line">
                    {exp.period}
                  </p>
                </div>

                {/* Timeline dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, type: "spring", stiffness: 400 }}
                  className="absolute left-[113px] sm:left-[153px] top-[42px] w-3.5 h-3.5 rounded-full
                    bg-[rgb(var(--accent-rgb))] border-2 border-[rgb(var(--bg))]
                    shadow-[0_0_0_4px_rgba(var(--accent-rgb),0.2)] hidden md:block"
                  aria-hidden="true"
                />

                {/* Content */}
                <div>
                  <div className="flex items-start gap-3 mb-3">
                    <div className="mt-0.5 p-2 rounded-xl bg-[rgb(var(--surface))] border border-[rgb(var(--border-rgb))] text-[rgb(var(--accent-rgb))]">
                      <Briefcase size={14} />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-[rgb(var(--ink))] text-base lg:text-lg">
                        {exp.role}
                      </h3>
                      <p className="text-[rgb(var(--accent-rgb))] font-semibold text-sm">{exp.company}</p>
                    </div>
                  </div>
                  <p className="text-sm text-[rgb(var(--ink-muted))] leading-relaxed mb-4 ml-0 sm:ml-11">
                    {exp.desc}
                  </p>
                  <div className="flex flex-wrap gap-2 ml-0 sm:ml-11">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs font-medium
                          bg-[rgb(var(--surface))] border border-[rgb(var(--border-rgb))]
                          text-[rgb(var(--ink-muted))]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
