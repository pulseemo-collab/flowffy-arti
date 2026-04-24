"use client";

import { motion } from "motion/react";

const reviews = [
  {
    name: "Emma L.",
    location: "London, UK",
    rating: 5,
    text: "I ordered a custom blush bouquet for my sister's birthday and she absolutely loves it. Two years later and it still looks perfect. Worth every penny!",
    avatar: "🌸",
  },
  {
    name: "Sofia R.",
    location: "Paris, France",
    rating: 5,
    text: "The craftsmanship is unbelievable. Each petal is shaped so carefully. My bouquet has become the focal point of my bedroom and I get compliments on it constantly.",
    avatar: "💐",
  },
  {
    name: "Mia K.",
    location: "New York, USA",
    rating: 5,
    text: "I'm allergic to real flowers so this was a dream come true. The colors are vibrant, the flowers look so real, and the packaging was absolutely adorable.",
    avatar: "🌺",
  },
];

export default function Testimonials() {
  return (
    <section
      id="reviews"
      className="py-24 px-6 bg-gradient-to-b from-cream via-petal/20 to-cream"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-rose text-xs font-semibold tracking-widest uppercase mb-3">
            ✦ &nbsp;Happy Customers&nbsp; ✦
          </p>
          <h2 className="font-display text-5xl md:text-6xl font-light italic text-bark">
            What they say
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="bg-white rounded-3xl p-7 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <span key={j} className="text-marigold text-sm">★</span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-mocha text-sm leading-relaxed mb-6 italic">
                &ldquo;{r.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-petal flex items-center justify-center text-lg flex-shrink-0">
                  {r.avatar}
                </div>
                <div>
                  <p className="text-bark font-semibold text-sm">{r.name}</p>
                  <p className="text-mocha/60 text-xs">{r.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
