const services = [
  {
    title: "Plumbing",
    desc: "Leak repairs, drain cleaning, toilet installation, faucet & sink replacement, garbage disposal, water heater (50-gal Rheem), P-trap and pop-up assembly.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <path d="M12 2v6M12 22v-2M4.93 4.93l4.24 4.24M19.07 19.07l-1.41-1.41M2 12h6M22 12h-2M4.93 19.07l4.24-4.24M14.83 9.17l4.24-4.24"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>
    ),
  },
  {
    title: "Electrical",
    desc: "Ceiling fan installation, pull chain replacement, light fixture installation, wiring repairs.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
      </svg>
    ),
  },
  {
    title: "Fencing",
    desc: "Wood and metal fence installation and repair. Custom gate work. Residential and commercial properties.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <rect x="3" y="3" width="4" height="18" rx="1"/>
        <rect x="10" y="3" width="4" height="18" rx="1"/>
        <rect x="17" y="3" width="4" height="18" rx="1"/>
        <line x1="3" y1="8" x2="21" y2="8"/>
        <line x1="3" y1="16" x2="21" y2="16"/>
      </svg>
    ),
  },
  {
    title: "Gutters",
    desc: "Gutter installation, modification, cleaning, and root removal. Keeps your home protected from water damage.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
  },
  {
    title: "Appliance Install",
    desc: "TV wall mounting (up to 65\"), shed assembly, garage door frame replacement, appliance hookup.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <rect x="2" y="3" width="20" height="14" rx="2"/>
        <line x1="8" y1="21" x2="16" y2="21"/>
        <line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    ),
  },
  {
    title: "Painting & More",
    desc: "Interior painting, insulation installation, wooden wall panels, junk removal, and general home maintenance.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <path d="M2 13.5V8a2 2 0 012-2h16a2 2 0 012 2v5.5"/>
        <path d="M10 20v-5a2 2 0 014 0v5"/>
        <line x1="3" y1="20" x2="21" y2="20"/>
      </svg>
    ),
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-[oklch(0.97_0.012_80)]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-[oklch(0.64_0.14_55)] mb-3 block">
            What Jesse Does
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-[oklch(0.18_0.025_60)] mb-4">
            One Call Handles It All
          </h2>
          <p className="text-lg text-[oklch(0.52_0.018_65)] max-w-xl">
            From a dripping faucet to a full fence install — Jesse brings 8 years of cross-trade skill to every job.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc) => (
            <div
              key={svc.title}
              className="group p-7 rounded-2xl bg-[oklch(0.94_0.020_78)] hover:bg-[oklch(0.92_0.05_78)] transition-colors duration-200"
            >
              <div className="w-12 h-12 rounded-xl bg-[oklch(0.97_0.012_80)] flex items-center justify-center mb-5 text-[oklch(0.64_0.14_55)] group-hover:bg-[oklch(0.64_0.14_55)] group-hover:text-white transition-all duration-200">
                {svc.icon}
              </div>
              <h3 className="font-display text-xl text-[oklch(0.18_0.025_60)] mb-2">{svc.title}</h3>
              <p className="text-sm text-[oklch(0.52_0.018_65)] leading-relaxed">{svc.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-10 border-t border-[oklch(0.87_0.025_75)]">
          <p className="text-sm text-[oklch(0.52_0.018_65)] mb-4 font-medium">Also handles:</p>
          <div className="flex flex-wrap gap-2">
            {["Drain Root Removal", "Sewer Cleaning", "Drain Line Inspection", "Toilet Installation", "Insulation", "Junk Hauling", "Shed Assembly", "Door Repair"].map((tag) => (
              <span key={tag} className="px-3 py-1 rounded-full border border-[oklch(0.87_0.025_75)] text-sm text-[oklch(0.52_0.018_65)]">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
