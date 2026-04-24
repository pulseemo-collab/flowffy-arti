"use client";

import { useState } from "react";
import { motion } from "motion/react";

const inputClass =
  "w-full px-4 py-3 rounded-xl border border-blush/50 bg-cream/60 text-bark placeholder:text-mocha/40 focus:outline-none focus:ring-2 focus:ring-rose/30 focus:border-rose/50 transition-all duration-200 font-sans text-sm";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    occasion: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function onChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section
      id="contact"
      className="py-24 px-6 bg-gradient-to-b from-cream to-petal/30"
    >
      <div className="max-w-xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <p className="text-rose text-xs font-semibold tracking-widest uppercase mb-3">
            ✦ &nbsp;Get in Touch&nbsp; ✦
          </p>
          <h2 className="font-display text-5xl font-light italic text-bark mb-3">
            Say hello
          </h2>
          <p className="text-mocha">
            Ready to order or have questions? I&apos;d love to hear from you.
          </p>
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="bg-white rounded-3xl p-8 shadow-sm"
        >
          {submitted ? (
            <div className="text-center py-10">
              <div className="text-5xl mb-4">🌸</div>
              <h3 className="font-display text-2xl font-semibold text-bark mb-2">
                Thank you!
              </h3>
              <p className="text-mocha text-sm leading-relaxed">
                I&apos;ll get back to you within 24 hours. Can&apos;t wait to
                create something beautiful for you!
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-bark mb-1.5">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    required
                    placeholder="Your name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-bark mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={onChange}
                    required
                    placeholder="your@email.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-bark mb-1.5">
                  Occasion
                </label>
                <select
                  name="occasion"
                  value={form.occasion}
                  onChange={onChange}
                  className={inputClass}
                >
                  <option value="">Select an occasion</option>
                  <option>Birthday</option>
                  <option>Anniversary</option>
                  <option>Wedding</option>
                  <option>{"Mother's Day"}</option>
                  <option>{"Valentine's Day"}</option>
                  <option>Graduation</option>
                  <option>Just because</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-bark mb-1.5">
                  Message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  rows={4}
                  placeholder="Tell me about your dream bouquet — colors, flowers, size, anything!"
                  className={`${inputClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-2xl bg-rose text-white font-semibold text-base hover:bg-rose/85 transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
              >
                Send Message &nbsp;✦
              </button>
            </form>
          )}
        </motion.div>

        {/* Socials */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-8 text-mocha text-sm"
        >
          <p>Or find me on</p>
          <div className="flex justify-center gap-4 mt-2 font-medium">
            <a href="#" className="text-rose hover:text-rose/70 transition-colors">
              Instagram
            </a>
            <span className="text-mocha/30">·</span>
            <a href="#" className="text-rose hover:text-rose/70 transition-colors">
              TikTok
            </a>
            <span className="text-mocha/30">·</span>
            <a href="#" className="text-rose hover:text-rose/70 transition-colors">
              Etsy
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
