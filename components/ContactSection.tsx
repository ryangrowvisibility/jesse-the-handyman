export default function ContactSection() {
  return (
    <section className="py-24 bg-[oklch(0.64_0.14_55)]">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="font-display text-4xl md:text-5xl text-white mb-4">
          Ready to Get Started?
        </h2>
        <p className="text-lg text-[oklch(0.95_0.04_75)] mb-10 max-w-xl mx-auto">
          Call Jesse directly. He&apos;ll answer, give you a free estimate, and get the job on the schedule.
          7 days a week, 7am to 7pm.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="tel:+12096722701"
            className="inline-flex items-center gap-3 px-10 py-5 bg-white text-[oklch(0.64_0.14_55)] font-bold text-lg rounded-full shadow-lg transition-all duration-150 hover:shadow-xl active:scale-[0.97] cursor-pointer"
            aria-label="Call Jesse at (209) 672-2701"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.27 1.2 2 2 0 012.27 0H5.3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.38 7.9a16 16 0 006.72 6.72l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7a2 2 0 011.72 2.02z"/>
            </svg>
            (209) 672-2701
          </a>
        </div>

        <div className="mt-10 flex flex-wrap gap-6 justify-center text-sm text-[oklch(0.95_0.04_75)]">
          <div className="flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
            Mon–Sun: 7am – 7pm
          </div>
          <div className="flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            Merced &amp; Modesto, CA
          </div>
          <div className="flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            Warranty-Backed Work
          </div>
        </div>
      </div>
    </section>
  );
}
