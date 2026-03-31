"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Publications", href: "#publications" }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu when route/hash changes
  useEffect(() => {
    const close = () => setMenuOpen(false);
    window.addEventListener("hashchange", close);
    return () => window.removeEventListener("hashchange", close);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-white/10 bg-[#121212]/80 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6 md:h-16 md:px-10">
          {/* Logo / Name */}
          <a
            href="#"
            className="group flex items-center gap-2"
            aria-label="Home"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-xs font-semibold uppercase tracking-widest text-white transition group-hover:border-cyan-300/60 group-hover:bg-cyan-300/10">
              MK
            </span>
            <span className="hidden text-sm font-medium tracking-wide text-white/90 sm:block">
              Muhammad Kamran
            </span>
          </a>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="rounded-full px-4 py-1.5 text-sm text-white/70 transition duration-200 hover:bg-white/[0.07] hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <a
            href="mailto:muhammadkamrankhan202@gmail.com"
            className="hidden rounded-full border border-white/20 bg-white/[0.05] px-5 py-2 text-xs font-medium uppercase tracking-[0.18em] text-white/90 transition duration-200 hover:border-cyan-300/50 hover:bg-cyan-300/10 hover:text-white md:block"
          >
            Contact
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex h-9 w-9 flex-col items-center justify-center gap-[5px] rounded-full border border-white/15 bg-white/[0.04] md:hidden"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span
              className={`block h-px w-4 bg-white/80 transition-all duration-300 ${
                menuOpen ? "translate-y-[5px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-px w-4 bg-white/80 transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-px w-4 bg-white/80 transition-all duration-300 ${
                menuOpen ? "-translate-y-[5px] -rotate-45" : ""
              }`}
            />
          </button>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed inset-x-0 top-14 z-40 border-b border-white/10 bg-[#121212]/95 px-6 pb-6 pt-4 backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-xl px-4 py-3 text-base text-white/80 transition hover:bg-white/[0.06] hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="mailto:muhammadkamrankhan202@gmail.com"
              onClick={() => setMenuOpen(false)}
              className="mt-4 block w-full rounded-xl border border-white/15 bg-white/[0.04] py-3 text-center text-sm font-medium uppercase tracking-[0.18em] text-white/90 transition hover:border-cyan-300/40 hover:bg-cyan-300/10"
            >
              Contact
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
