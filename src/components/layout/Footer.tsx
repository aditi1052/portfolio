"use client";
import { Github, Linkedin, Mail } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { motion } from "framer-motion";

export function Footer() {
  return (
    <footer className="bg-[#080810] border-t border-white/[0.05] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 3xl:px-16
        flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="font-display font-extrabold text-xl text-white">
          {siteConfig.initials}<span className="text-[rgb(var(--accent-rgb))]">.</span>
        </div>
        <p className="text-xs text-white/25">
          © {new Date().getFullYear()} {siteConfig.name}. Built with Next.js & Tailwind CSS.
        </p>
        <div className="flex items-center gap-3">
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
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
              className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center
                text-white/30 hover:text-[rgb(var(--accent-rgb))] hover:border-[rgb(var(--accent-rgb))]/40
                transition-colors duration-200"
            >
              <Icon size={14} />
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  );
}
