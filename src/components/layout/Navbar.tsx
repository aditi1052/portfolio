"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { useScrolled, useActiveSection } from "@/hooks/useScroll";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { siteConfig, navLinks } from "@/lib/config";
import { cn } from "@/lib/utils";

export function Navbar() {
  const scrolled = useScrolled(30);
  const [open, setOpen] = useState(false);
  const sectionIds = navLinks.map((l) => l.href.replace("#", ""));
  const active = useActiveSection(sectionIds);

  const handleNav = (href: string) => {
    setOpen(false);
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-[rgb(var(--nav-bg))]/85 backdrop-blur-xl border-b border-[rgb(var(--border-rgb))]/60 shadow-sm"
            : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 3xl:px-16">
          <div className="flex items-center justify-between h-16 lg:h-18">
            {/* Logo */}
            <motion.button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="font-display font-extrabold text-xl tracking-tight text-[rgb(var(--ink))]"
            >
              {siteConfig.initials}
              <span className="text-[rgb(var(--accent-rgb))]">.</span>
            </motion.button>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {navLinks.map((link) => {
                const id = link.href.replace("#", "");
                const isActive = active === id;
                return (
                  <button
                    key={link.href}
                    onClick={() => handleNav(link.href)}
                    className={cn(
                      "relative px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200",
                      isActive
                        ? "text-[rgb(var(--accent-rgb))]"
                        : "text-[rgb(var(--ink-muted))] hover:text-[rgb(var(--ink))]"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 bg-[rgb(var(--accent-rgb))]/10 rounded-lg"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                      />
                    )}
                    {link.label}
                  </button>
                );
              })}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <motion.a
                href={siteConfig.resumeUrl}
                download
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full
                  bg-[rgb(var(--accent-rgb))] text-white text-sm font-semibold
                  shadow-md hover:shadow-glow-accent transition-shadow duration-200"
              >
                <Download size={13} />
                Resume
              </motion.a>

              {/* Mobile hamburger */}
              <motion.button
                onClick={() => setOpen(!open)}
                whileTap={{ scale: 0.9 }}
                aria-label="Toggle menu"
                className="lg:hidden p-2 rounded-lg text-[rgb(var(--ink-muted))]
                  border border-[rgb(var(--border-rgb))] bg-[rgb(var(--surface))]"
              >
                {open ? <X size={18} /> : <Menu size={18} />}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-[rgb(var(--surface))]
                border-l border-[rgb(var(--border-rgb))] p-6 flex flex-col lg:hidden"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="font-display font-extrabold text-xl">
                  {siteConfig.initials}<span className="text-[rgb(var(--accent-rgb))]">.</span>
                </span>
                <button onClick={() => setOpen(false)} className="p-2 text-[rgb(var(--ink-muted))]">
                  <X size={20} />
                </button>
              </div>
              <nav className="flex flex-col gap-1 flex-1">
                {navLinks.map((link, i) => (
                  <motion.button
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    onClick={() => handleNav(link.href)}
                    className="text-left px-4 py-3 rounded-xl text-base font-medium
                      text-[rgb(var(--ink-muted))] hover:text-[rgb(var(--ink))]
                      hover:bg-[rgb(var(--surface2))] transition-colors"
                  >
                    {link.label}
                  </motion.button>
                ))}
              </nav>
              <a
                href={siteConfig.resumeUrl}
                download
                className="flex items-center justify-center gap-2 mt-6 py-3 rounded-full
                  bg-[rgb(var(--accent-rgb))] text-white font-semibold"
              >
                <Download size={14} />
                Download Resume
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
