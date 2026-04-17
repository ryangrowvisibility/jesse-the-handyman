export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-[oklch(0.97_0.012_80)]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[oklch(0.64_0.14_55)] mb-3 block">
              About Jesse
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-[oklch(0.18_0.025_60)] mb-6">
              8 Years of Getting It Right
            </h2>
            <div className="space-y-5 text-[oklch(0.52_0.018_65)] leading-relaxed text-base">
              <p>
                Jesse has been the go-to handyman for homeowners in Merced and Modesto since 2018.
                Where other contractors specialize in one trade, Jesse handles the full picture —
                plumbing, electrical, fencing, gutters, appliances, painting, and more.
              </p>
              <p>
                Every job comes with a warranty. Jesse uses quality materials and premium tools,
                because he knows a repair that fails in three months isn&apos;t really a repair.
                He responds personally to every customer, before and after the job.
              </p>
              <p>
                When you call Jesse, Jesse answers. When he says he&apos;ll be there, he&apos;ll be there —
                seven days a week, 7am to 7pm.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {[
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                ),
                title: "Warranty-Backed Workmanship",
                desc: "Every job is guaranteed. If something isn't right, Jesse comes back and makes it right.",
              },
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </svg>
                ),
                title: "Open 7 Days, 7am – 7pm",
                desc: "Monday through Sunday, Merced and Modesto. No weekday-only schedule.",
              },
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                    <polyline points="14 2 14 8 20 8"/>
                    <line x1="16" y1="13" x2="8" y2="13"/>
                    <line x1="16" y1="17" x2="8" y2="17"/>
                    <polyline points="10 9 9 9 8 9"/>
                  </svg>
                ),
                title: "Premium Materials, Every Time",
                desc: "Jesse only uses high-quality tools and materials — not the cheapest option, the right option.",
              },
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
                  </svg>
                ),
                title: "Residential & Commercial",
                desc: "Single-family homes, rentals, small businesses — Jesse handles all property types.",
              },
            ].map((item) => (
              <div key={item.title} className="flex gap-4 p-5 rounded-xl bg-[oklch(0.94_0.020_78)]">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[oklch(0.64_0.14_55)] text-white flex items-center justify-center">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-[oklch(0.18_0.025_60)] mb-1">{item.title}</h3>
                  <p className="text-sm text-[oklch(0.52_0.018_65)]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
