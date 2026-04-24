"use client";

import { motion } from "motion/react";

const floaters = [
  { emoji: "🌸", cls: "text-5xl", style: { top: "14%", left: "7%" }, delay: 0, dur: 4.5 },
  { emoji: "🌼", cls: "text-4xl", style: { top: "22%", right: "9%" }, delay: 0.3, dur: 5 },
  { emoji: "🌺", cls: "text-3xl", style: { top: "62%", left: "5%" }, delay: 0.7, dur: 4 },
  { emoji: "💐", cls: "text-4xl", style: { top: "68%", right: "7%" }, delay: 0.2, dur: 5.5 },
  { emoji: "🌷", cls: "text-3xl", style: { top: "38%", left: "14%" }, delay: 0.9, dur: 4.8 },
  { emoji: "🌻", cls: "text-3xl", style: { top: "18%", right: "24%" }, delay: 0.5, dur: 5.2 },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-cream via-petal/40 to-cream pt-16">
      {/* Soft blobs */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <motion.div
          animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-10 right-0 w-80 h-80 rounded-full bg-blush/30 blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.18, 1], opacity: [0.25, 0.45, 0.25] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="absolute bottom-10 -left-10 w-96 h-96 rounded-full bg-powder/25 blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.35, 0.2] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute top-1/3 left-1/3 w-72 h-72 rounded-full bg-lemon/20 blur-3xl"
        />
      </div>

      {/* Floating emojis */}
      {floaters.map((f, i) => (
        <motion.div
          key={i}
          className={`absolute ${f.cls} select-none pointer-events-none`}
          style={f.style}
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: 1, scale: 1, y: [0, -14, 0], rotate: [0, 6, 0] }}
          transition={{
            opacity: { duration: 0.6, delay: f.delay + 0.5 },
            scale: { duration: 0.6, delay: f.delay + 0.5 },
            y: { duration: f.dur, repeat: Infinity, ease: "easeInOut", delay: f.delay },
            rotate: { duration: f.dur, repeat: Infinity, ease: "easeInOut", delay: f.delay },
          }}
        >
          {f.emoji}
        </motion.div>
      ))}

      {/* Main content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-blush/40 border border-blush/60 text-rose text-sm font-semibold mb-8"
        >
          <span className="text-xs">✦</span>
          Handcrafted with love
          <span className="text-xs">✦</span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="font-display text-6xl md:text-8xl font-light italic text-bark leading-[1.05] mb-6"
        >
          Handmade flowers
          <br />
          <span className="not-italic font-semibold text-rose">that last forever</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.25 }}
          className="text-mocha text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10"
        >
          Each bouquet is lovingly crafted from pipe cleaners — soft, tactile, and
          eternally beautiful. No wilting, no water needed. Just pure floral joy.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.38 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#collection"
            className="inline-flex items-center justify-center gap-2 px-9 py-4 rounded-full bg-rose text-white font-semibold text-base hover:bg-rose/85 transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
          >
            View Collection
          </a>
          <a
            href="#custom"
            className="inline-flex items-center justify-center gap-2 px-9 py-4 rounded-full border-2 border-rose text-rose font-semibold text-base hover:bg-petal/60 transition-all duration-200"
          >
            Create Your Bouquet
          </a>
        </motion.div>

        {/* Scroll nudge */}
        <motion.div
          className="mt-16 flex flex-col items-center gap-2 text-mocha/50 text-xs tracking-wide"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <span>scroll to explore</span>
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-8 bg-gradient-to-b from-rose/40 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
