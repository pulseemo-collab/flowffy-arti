"use client";

import { motion } from "motion/react";

const options = [
  { emoji: "🎨", label: "Color palette", desc: "Any color you can imagine" },
  { emoji: "🌸", label: "Flower type", desc: "Roses, peonies, wildflowers & more" },
  { emoji: "🎀", label: "Ribbon & wrap", desc: "Satin, jute, lace, or twine" },
  { emoji: "📦", label: "Gift packaging", desc: "Add a handwritten message" },
];

export default function CustomOrder() {
  return (
    <section
      id="custom"
      className="py-24 px-6 bg-gradient-to-br from-petal/60 via-blush/20 to-petal/60"
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-rose text-xs font-semibold tracking-widest uppercase mb-3">
              ✦ &nbsp;Custom Orders&nbsp; ✦
            </p>
            <h2 className="font-display text-5xl md:text-6xl font-light italic text-bark mb-5 leading-tight">
              Design your
              <br />
              <span className="not-italic font-semibold text-rose">dream bouquet</span>
            </h2>
            <p className="text-mocha text-lg leading-relaxed mb-8">
              Every bouquet is made to order with your vision in mind. Share your
              colors, favorite flowers, and the occasion — I&apos;ll craft something
              truly special just for you.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-rose text-white font-semibold text-base hover:bg-rose/85 transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Create Your Bouquet &nbsp;✦
            </a>
          </motion.div>

          {/* Options grid */}
          <div className="grid grid-cols-2 gap-4">
            {options.map((opt, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white/70 backdrop-blur-sm rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className="text-3xl mb-3">{opt.emoji}</div>
                <p className="font-display text-lg font-semibold text-bark mb-1">
                  {opt.label}
                </p>
                <p className="text-mocha text-sm">{opt.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
