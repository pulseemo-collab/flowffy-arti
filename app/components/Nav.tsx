"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

const links = [
  { href: "#collection", label: "Collection" },
  { href: "#custom", label: "Custom Order" },
  { href: "#about", label: "About" },
  { href: "#reviews", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream/90 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between py-4">
        {/* Logo */}
        <a
          href="#"
          className="font-display text-2xl font-semibold italic text-bark tracking-tight"
        >
          flowffy<span className="text-rose">.art</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-sans font-medium text-mocha hover:text-rose transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="#collection"
          className="hidden md:inline-flex items-center px-5 py-2.5 rounded-full bg-rose text-white text-sm font-semibold hover:bg-rose/85 transition-all duration-200 shadow-sm hover:shadow-md"
        >
          Order Now
        </a>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span className="block w-5 h-0.5 bg-bark rounded-full" />
          <span className="block w-5 h-0.5 bg-bark rounded-full" />
          <span className="block w-5 h-0.5 bg-bark rounded-full" />
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-cream/97 backdrop-blur-md border-t border-blush/30 px-6 pb-5 pt-3"
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="block py-3 text-mocha font-medium hover:text-rose transition-colors border-b border-petal/40 last:border-0"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#collection"
              onClick={() => setMenuOpen(false)}
              className="mt-4 block text-center px-5 py-3 rounded-full bg-rose text-white text-sm font-semibold"
            >
              Order Now
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
