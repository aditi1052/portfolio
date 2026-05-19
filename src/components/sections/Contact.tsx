"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, Send, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { staggerContainer, staggerItem, slideLeft, slideRight } from "@/lib/variants";

const contactLinks = [
  { icon: Mail, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/aditi-dhumal1052", href: siteConfig.linkedin },
  { icon: Github, label: "GitHub", value: "github.com/aditi1052", href: siteConfig.github },
  { icon: Phone, label: "Phone", value: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/\s/g, "")}` },
];

export function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Integrate with Resend / EmailJS / Formspree here
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32 bg-[rgb(var(--ink))] overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px]
        bg-[rgb(var(--accent-rgb))]/10 blur-3xl rounded-full pointer-events-none" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 3xl:px-16">
        <SectionHeader
          tag="Contact"
          title="Let's Connect"
          subtitle="Open to opportunities, collaborations, or just a good conversation."
          light
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

          {/* Info */}
          <motion.div
            variants={slideLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <p className="text-base text-white/60 leading-relaxed mb-8">
              I&apos;m always open to exciting opportunities, freelance projects, and meaningful connections. Feel free to reach out — I&apos;d love to connect!
            </p>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-4"
            >
              {contactLinks.map(({ icon: Icon, label, value, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  variants={staggerItem}
                  whileHover={{ x: 6 }}
                  className="flex items-center gap-4 group"
                  aria-label={label}
                >
                  <div className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/[0.1]
                    flex items-center justify-center text-white/50
                    group-hover:bg-[rgb(var(--accent-rgb))]/20 group-hover:border-[rgb(var(--accent-rgb))]/40
                    group-hover:text-[rgb(var(--accent-rgb))] transition-all duration-200">
                    <Icon size={16} />
                  </div>
                  <div>
                    <p className="text-xs text-white/30 font-medium">{label}</p>
                    <p className="text-sm text-white/70 group-hover:text-white transition-colors font-medium">{value}</p>
                  </div>
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Form */}
          <motion.div
            variants={slideRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {[
                { name: "name", label: "YOUR NAME", placeholder: "Jane Smith", type: "text" },
                { name: "email", label: "EMAIL", placeholder: "jane@company.com", type: "email" },
              ].map((field) => (
                <div key={field.name} className="space-y-1.5">
                  <label className="text-[10px] font-bold tracking-[0.2em] text-white/35 uppercase font-mono" htmlFor={field.name}>
                    {field.label}
                  </label>
                  <input
                    id={field.name}
                    type={field.type}
                    value={form[field.name as keyof typeof form]}
                    onChange={(e) => setForm((f) => ({ ...f, [field.name]: e.target.value }))}
                    placeholder={field.placeholder}
                    required
                    className="w-full px-4 py-3 rounded-xl text-sm font-medium
                      bg-white/[0.05] border border-white/[0.1] text-white
                      placeholder:text-white/20 font-body
                      focus:outline-none focus:border-[rgb(var(--accent-rgb))]/60 focus:bg-white/[0.08]
                      transition-all duration-200"
                  />
                </div>
              ))}

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold tracking-[0.2em] text-white/35 uppercase font-mono" htmlFor="message">
                  MESSAGE
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Hi, I'd love to connect…"
                  required
                  className="w-full px-4 py-3 rounded-xl text-sm font-medium resize-none
                    bg-white/[0.05] border border-white/[0.1] text-white
                    placeholder:text-white/20 font-body
                    focus:outline-none focus:border-[rgb(var(--accent-rgb))]/60 focus:bg-white/[0.08]
                    transition-all duration-200"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl
                  bg-[rgb(var(--accent-rgb))] text-white font-semibold text-sm
                  shadow-lg hover:shadow-glow-accent transition-shadow duration-300"
              >
                {sent ? (
                  <><CheckCircle2 size={16} /> Message Sent!</>
                ) : (
                  <><Send size={14} /> Send Message</>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
