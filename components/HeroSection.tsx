import Image from "next/image";

const photos = [
  "https://s3-media0.fl.yelpcdn.com/bphoto/2knekcuI_nrra2J92wrXPA/l.jpg",
  "https://s3-media0.fl.yelpcdn.com/bphoto/laT6h0x91i9l_k33H4UIRw/l.jpg",
  "https://s3-media0.fl.yelpcdn.com/bphoto/ShxQMnWHALOXXlG1oc8jaQ/l.jpg",
  "https://s3-media0.fl.yelpcdn.com/bphoto/8_gz4svFfxkZTlijXNOOCA/l.jpg",
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden min-h-[100dvh] flex items-center bg-[oklch(0.97_0.012_80)]">
      {/* Decorative "28" */}
      <span
        className="absolute right-0 bottom-0 font-display text-[28rem] leading-none font-bold text-[oklch(0.90_0.06_78)] select-none pointer-events-none hidden lg:block"
        aria-hidden="true"
      >
        28
      </span>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center w-full">
        {/* Text */}
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[oklch(0.92_0.05_78)] text-[oklch(0.52_0.018_65)] text-xs font-semibold uppercase tracking-widest mb-6">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M6 1l1.35 2.73L10.5 4.27l-2.25 2.19.53 3.09L6 8.1l-2.78 1.45.53-3.09L1.5 4.27l3.15-.54L6 1z" fill="oklch(0.64 0.14 55)" />
            </svg>
            4.9★ · 28 Five-Star Reviews
          </div>

          <h1 className="font-display text-5xl md:text-6xl text-[oklch(0.18_0.025_60)] leading-tight mb-6">
            Merced&apos;s Most<br />
            <em className="not-italic text-[oklch(0.64_0.14_55)]">Versatile</em><br />
            Handyman
          </h1>

          <p className="text-lg text-[oklch(0.52_0.018_65)] leading-relaxed mb-8 max-w-lg">
            Jesse handles it all — plumbing, electrical, fencing, gutters, appliances, and more.
            8 years of warranty-backed craftsmanship, open 7 days a week in Merced and Modesto.
          </p>

          <div className="flex flex-wrap gap-3 mb-10">
            {["7 Days a Week", "Warranty-Backed Work", "Free Estimates", "Residential & Commercial"].map((tag) => (
              <span key={tag} className="px-3 py-1 rounded-full bg-[oklch(0.92_0.05_78)] text-[oklch(0.38_0.025_60)] text-sm font-medium">
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="tel:+12096722701"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[oklch(0.64_0.14_55)] text-white font-semibold rounded-full transition-all duration-150 hover:bg-[oklch(0.58_0.15_52)] active:scale-[0.97] cursor-pointer text-base"
              aria-label="Call Jesse at (209) 672-2701"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.27 1.2 2 2 0 012.27 0H5.3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.38 7.9a16 16 0 006.72 6.72l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7a2 2 0 011.72 2.02z"/>
              </svg>
              (209) 672-2701
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-[oklch(0.87_0.025_75)] text-[oklch(0.38_0.025_60)] font-semibold rounded-full transition-all duration-150 hover:border-[oklch(0.64_0.14_55)] hover:text-[oklch(0.64_0.14_55)] cursor-pointer text-base"
            >
              View Services
            </a>
          </div>
        </div>

        {/* Photo Grid */}
        <div className="hidden lg:grid grid-cols-2 gap-3">
          {photos.map((url, i) => (
            <div key={i} className="relative aspect-square rounded-2xl overflow-hidden">
              <Image
                src={url}
                alt={`Jesse The Handyman work photo ${i + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 0px, 280px"
                priority={i < 2}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
