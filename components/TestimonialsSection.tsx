const testimonials = [
  {
    quote:
      "Jesse repaired two kitchen sink leaks and installed a new garbage disposal — all in one visit. He even replaced a damaged drain pipe left by a previous contractor. Professional, punctual, and did it right.",
    context: "Kitchen Plumbing · Modesto",
  },
  {
    quote:
      "My toilet delivery came with unexpected installation challenges, but Jesse went above and beyond to get the job done anyway. I was impressed by his professionalism and his commitment to finishing what he started.",
    context: "Toilet Installation · Merced",
  },
  {
    quote:
      "Jesse renovated the interior of our wood shed — insulation, wooden wall panels, ceiling work, and full interior painting. The finished product exceeded our expectations. Highly recommend.",
    context: "Shed Renovation · Modesto",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-[oklch(0.20_0.025_60)]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-[oklch(0.64_0.14_55)] mb-3 block">
            What Customers Say
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-white">
            28 Five-Star Stories
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <figure key={i} className="flex flex-col p-8 rounded-2xl bg-[oklch(0.15_0.030_50)]">
              <svg width="32" height="24" viewBox="0 0 32 24" fill="oklch(0.64 0.14 55)" className="mb-5" aria-hidden="true">
                <path d="M0 24V14.4C0 6.4 4 1.8 12 0l1.8 2.4C8.8 3.8 6 6.6 5.4 11H10V24H0zm18 0V14.4C18 6.4 22 1.8 30 0l1.8 2.4C26.8 3.8 24 6.6 23.4 11H28V24H18z"/>
              </svg>
              <blockquote className="font-display text-lg text-[oklch(0.92_0.012_78)] leading-relaxed flex-1 italic">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 text-xs text-[oklch(0.64_0.14_55)] font-semibold uppercase tracking-wide">
                {t.context}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="https://yelp.com/biz/jesse-the-handyman-modesto"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[oklch(0.70_0.018_65)] hover:text-[oklch(0.64_0.14_55)] transition-colors duration-200 text-sm font-medium cursor-pointer"
          >
            Read all reviews on Yelp
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <line x1="7" y1="17" x2="17" y2="7"/>
              <polyline points="7 7 17 7 17 17"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
