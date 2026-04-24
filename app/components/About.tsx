"use client";

import { motion } from "motion/react";

const stats = [
  { num: "200+", label: "Bouquets made" },
  { num: "50+", label: "Happy customers" },
  { num: "∞", label: "Years they last" },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-cream">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Illustration panel */}
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-petal to-blush/50 aspect-[4/5] flex flex-col items-center justify-center shadow-xl">
              <div className="text-8xl mb-3 drop-shadow-sm">🌺</div>
              <p className="text-mocha/60 text-sm italic font-sans">crafting something special</p>
              <div className="absolute top-5 right-5 text-4xl opacity-30 rotate-12">🌸</div>
              <div className="absolute bottom-5 left-5 text-3xl opacity-30 -rotate-6">🌼</div>
              <div className="absolute top-1/2 right-3 text-2xl opacity-20">🌷</div>
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ rotate: [-2, 2, -2] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-4 -right-4 bg-rose text-white px-5 py-3 rounded-2xl shadow-lg text-sm font-semibold"
            >
              ✦ Made with love
            </motion.div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-rose text-xs font-semibold tracking-widest uppercase mb-3">
              ✦ &nbsp;About the Artist&nbsp; ✦
            </p>
            <h2 className="font-display text-5xl font-light italic text-bark mb-6 leading-tight">
              Hi, I&apos;m the maker<br />behind every bloom
            </h2>

            <div className="space-y-4 text-mocha text-base leading-relaxed">
              <p>
                What started as a quiet hobby during a rainy afternoon turned into a
                full-blown obsession with pipe cleaners and petals. I discovered
                that with enough patience and creativity, you could recreate the
                delicate beauty of real flowers — flowers that would never wilt.
              </p>
              <p>
                Every bouquet I make is a small meditation. I twist, shape, and
                arrange each piece by hand, thinking about the person it&apos;s going
                to, the occasion it&apos;s meant for, and the feeling I want it to carry.
              </p>
              <p>
                <strong className="text-bark">flowffy.art</strong> is my little
                corner of the internet where I share these forever flowers with
                people who believe that beautiful things should last.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-9 pt-8 border-t border-blush/40">
              {stats.map((s, i) => (
                <div key={i} className="text-center">
                  <p className="font-display text-3xl font-semibold text-rose">
                    {s.num}
                  </p>
                  <p className="text-mocha text-xs mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
