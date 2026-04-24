"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const faqs = [
  {
    q: "How long do the bouquets last?",
    a: "Forever! Pipe cleaner flowers don't wilt, fade, or need water. With gentle care — kept away from moisture and direct sunlight — your bouquet will look beautiful for years, or even decades.",
  },
  {
    q: "How long does an order take?",
    a: "Ready-made bouquets ship within 3–5 business days. Custom orders take 7–14 days depending on complexity. Need it sooner? Rush orders may be available — just ask!",
  },
  {
    q: "Can I request specific colors?",
    a: "Absolutely! Custom color requests are my favorite. Just share your palette in the order form or DM me on Instagram. If I can source the pipe cleaners in that color, I can make it.",
  },
  {
    q: "Do you ship internationally?",
    a: "Yes! I ship worldwide. Shipping costs and times vary by destination. International packages are well-padded and wrapped beautifully for a great unboxing experience.",
  },
  {
    q: "What occasions are these perfect for?",
    a: "Birthdays, anniversaries, Valentine's Day, Mother's Day, weddings, graduations — or just because. They also make wonderful sympathy gifts since they'll last long after the moment.",
  },
  {
    q: "Are they safe around children or pets?",
    a: "The pipe cleaners are made from chenille and wire. They are decorative items and not intended as toys, so I recommend keeping them out of reach of small children and pets.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 px-6 bg-cream">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-rose text-xs font-semibold tracking-widest uppercase mb-3">
            ✦ &nbsp;FAQ&nbsp; ✦
          </p>
          <h2 className="font-display text-5xl font-light italic text-bark">
            Questions & answers
          </h2>
        </motion.div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm"
            >
              <button
                className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-petal/10 transition-colors duration-200"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="font-display text-lg font-semibold text-bark">
                  {faq.q}
                </span>
                <motion.span
                  animate={{ rotate: open === i ? 45 : 0 }}
                  transition={{ duration: 0.22, ease: "easeInOut" }}
                  className="text-rose text-2xl font-light flex-shrink-0 leading-none"
                >
                  +
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                    style={{ overflow: "hidden" }}
                  >
                    <div className="px-6 pb-5 pt-3 border-t border-petal/40">
                      <p className="text-mocha text-sm leading-relaxed">{faq.a}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
