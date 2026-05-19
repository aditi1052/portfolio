"use client";
import { motion } from "framer-motion";
import { siteConfig, highlights } from "@/lib/config";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { staggerContainer, staggerItem, slideLeft, slideRight } from "@/lib/variants";

export function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32 bg-[rgb(var(--ink))] overflow-hidden">
      {/* Subtle grid */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.8) 1px, transparent 0)", backgroundSize: "48px 48px" }}
        aria-hidden="true"
      />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 3xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Text */}
          <motion.div
            variants={slideLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <SectionHeader
              tag="About Me"
              title={`Who I Am`}
              subtitle={undefined}
              light
            />
            <div className="space-y-5 text-white/65 leading-relaxed">
              <p className="text-base lg:text-lg">
  I&apos;m a <strong className="text-amber-300 font-semibold">Data Engineer</strong> who
  enjoys the full journey of data — from building reliable pipelines to visualizing
  insights that drive real decisions. Currently crafting production-grade lakehouse
  solutions at a startup, I bring engineering rigour and an analyst&apos;s curiosity to
  everything I work on.
</p>
<p className="text-base lg:text-lg">
  My background spans a Computer Science degree, a postgraduate specialisation in
  <strong className="text-white font-medium"> Data Science & Analytics</strong>, and
  hands-on experience across the modern data stack — Databricks, Delta Lake, Power BI,
  and Python.
</p>
<p className="text-base lg:text-lg">
  Outside the terminal, I&apos;ve spent a decade practising
  <strong className="text-white font-medium"> Bharatanatyam</strong> and have competed
  in state-level theatre — two pursuits that have quietly shaped how I approach my work:
  with precision, storytelling, and the discipline to see complex things through.
</p>
            </div>
          </motion.div>

          {/* Highlight cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 gap-4"
          >
            {highlights.map((h) => (
              <motion.div
                key={h.title}
                variants={staggerItem}
                whileHover={{ x: 6, scale: 1.01 }}
                className="flex items-start gap-4 p-5 rounded-2xl
                  bg-white/[0.04] border border-white/[0.08]
                  hover:border-white/20 hover:bg-white/[0.07]
                  transition-all duration-300 cursor-default"
              >
                <span className="text-2xl mt-0.5 flex-shrink-0" role="img" aria-label={h.title}>{h.icon}</span>
                <div>
                  <h3 className="font-display font-semibold text-white mb-1">{h.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed">{h.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
