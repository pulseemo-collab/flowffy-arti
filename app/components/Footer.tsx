export default function Footer() {
  return (
    <footer className="bg-bark text-cream/80 py-12 px-6 text-center">
      <p className="font-display text-2xl italic font-light mb-1">
        flowffy<span className="text-blush">.art</span>
      </p>
      <p className="text-sm text-cream/50 mb-6">
        Handmade flowers that last forever &nbsp;✦
      </p>
      <div className="flex justify-center gap-6 text-xs text-cream/40 mb-6">
        <a href="#collection" className="hover:text-cream/70 transition-colors">
          Collection
        </a>
        <span>·</span>
        <a href="#custom" className="hover:text-cream/70 transition-colors">
          Custom Orders
        </a>
        <span>·</span>
        <a href="#about" className="hover:text-cream/70 transition-colors">
          About
        </a>
        <span>·</span>
        <a href="#contact" className="hover:text-cream/70 transition-colors">
          Contact
        </a>
      </div>
      <p className="text-xs text-cream/25">
        © 2026 flowffy.art — Made with love 🌸
      </p>
    </footer>
  );
}
