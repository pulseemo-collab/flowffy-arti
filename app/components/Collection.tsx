"use client";

import { motion } from "motion/react";

const products = [
  {
    id: 1,
    name: "Blush Peony Bouquet",
    price: "$45",
    description: "Soft blush peonies wrapped in sage ribbon — a timeless classic that never fades.",
    emoji: "🌸",
    gradient: "from-petal to-blush/40",
    tag: "Bestseller",
    tagStyle: "bg-rose text-white",
  },
  {
    id: 2,
    name: "Wildflower Mix",
    price: "$38",
    description: "A cheerful meadow bouquet in every pastel hue — sunshine in flower form.",
    emoji: "🌼",
    gradient: "from-lemon/60 to-sage/40",
    tag: "New",
    tagStyle: "bg-sage text-bark",
  },
  {
    id: 3,
    name: "Baby Blue Romance",
    price: "$42",
    description: "Delicate blue blooms and white daisies, tied with a pearl-white satin ribbon.",
    emoji: "🌷",
    gradient: "from-powder/70 to-breeze/30",
    tag: null,
    tagStyle: "",
  },
  {
    id: 4,
    name: "Sunburst Bouquet",
    price: "$48",
    description: "Bright pipe-cleaner sunflowers that bring the warmth of summer indoors, forever.",
    emoji: "🌻",
    gradient: "from-lemon/70 to-marigold/40",
    tag: "Popular",
    tagStyle: "bg-marigold text-bark",
  },
  {
    id: 5,
    name: "Lavender Haze",
    price: "$44",
    description: "Dreamy lavender and lilac blooms in a full romantic bouquet you'll keep forever.",
    emoji: "💜",
    gradient: "from-lavender/70 to-petal/40",
    tag: null,
    tagStyle: "",
  },
  {
    id: 6,
    name: "Custom Bouquet",
    price: "from $55",
    description: "Choose your colors, flower types, and ribbon. Made just for you, with love.",
    emoji: "✨",
    gradient: "from-nude/70 to-petal/50",
    tag: "Custom",
    tagStyle: "bg-warm text-white",
  },
];

export default function Collection() {
  return (
    <section id="collection" className="py-24 px-6 bg-cream">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-rose text-xs font-semibold tracking-widest uppercase mb-3">
            ✦ &nbsp;Our Collection&nbsp; ✦
          </p>
          <h2 className="font-display text-5xl md:text-6xl font-light italic text-bark mb-4">
            Forever bouquets
          </h2>
          <p className="text-mocha text-lg max-w-lg mx-auto">
            Each piece is handcrafted to order. No two bouquets are exactly alike.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5"
            >
              {/* Visual */}
              <div
                className={`relative h-52 bg-gradient-to-br ${p.gradient} flex items-center justify-center`}
              >
                <span className="text-6xl select-none group-hover:scale-110 transition-transform duration-300 drop-shadow-sm">
                  {p.emoji}
                </span>
                {p.tag && (
                  <span
                    className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold ${p.tagStyle}`}
                  >
                    {p.tag}
                  </span>
                )}
              </div>

              {/* Body */}
              <div className="p-6">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-display text-xl font-semibold text-bark">
                    {p.name}
                  </h3>
                  <span className="font-display text-lg font-semibold text-rose whitespace-nowrap">
                    {p.price}
                  </span>
                </div>
                <p className="text-mocha text-sm leading-relaxed mb-5">
                  {p.description}
                </p>
                <button className="w-full py-3 rounded-2xl border-2 border-rose text-rose text-sm font-semibold hover:bg-rose hover:text-white transition-all duration-200">
                  Order Now
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom link */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-14"
        >
          <p className="text-mocha mb-4">Looking for something one-of-a-kind?</p>
          <a
            href="#custom"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-bark text-cream font-semibold hover:bg-bark/85 transition-all duration-200 shadow-md hover:shadow-lg"
          >
            Create Your Bouquet →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
