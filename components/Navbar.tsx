export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-[oklch(0.97_0.012_80)]/95 backdrop-blur-sm border-b border-[oklch(0.87_0.025_75)]">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div>
          <span className="font-display text-xl text-[oklch(0.18_0.025_60)] tracking-tight">
            Jesse The Handyman
          </span>
        </div>
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          <a href="#services" className="text-sm font-medium text-[oklch(0.52_0.018_65)] hover:text-[oklch(0.64_0.14_55)] transition-colors duration-200 cursor-pointer">
            Services
          </a>
          <a href="#photos" className="text-sm font-medium text-[oklch(0.52_0.018_65)] hover:text-[oklch(0.64_0.14_55)] transition-colors duration-200 cursor-pointer">
            Work
          </a>
          <a href="#about" className="text-sm font-medium text-[oklch(0.52_0.018_65)] hover:text-[oklch(0.64_0.14_55)] transition-colors duration-200 cursor-pointer">
            About
          </a>
          <a
            href="tel:+12096722701"
            className="px-4 py-2 bg-[oklch(0.64_0.14_55)] text-white text-sm font-semibold rounded-full transition-transform duration-150 hover:bg-[oklch(0.58_0.15_52)] active:scale-[0.97] cursor-pointer"
            aria-label="Call Jesse at (209) 672-2701"
          >
            (209) 672-2701
          </a>
        </nav>
        <a
          href="tel:+12096722701"
          className="md:hidden px-4 py-2 bg-[oklch(0.64_0.14_55)] text-white text-sm font-semibold rounded-full active:scale-[0.97] transition-transform duration-150 cursor-pointer"
          aria-label="Call Jesse"
        >
          Call Now
        </a>
      </div>
    </header>
  );
}
