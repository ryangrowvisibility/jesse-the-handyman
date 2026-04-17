const stats = [
  { value: "4.9★", label: "Google Rating" },
  { value: "28", label: "Five-Star Reviews" },
  { value: "8 Yrs", label: "In Business" },
  { value: "7 Days", label: "Always Available" },
];

export default function TrustBar() {
  return (
    <section className="bg-[oklch(0.15_0.030_50)] py-10" aria-label="Trust signals">
      <div className="max-w-6xl mx-auto px-6">
        <dl className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <dt className="font-display text-3xl md:text-4xl text-[oklch(0.64_0.14_55)] mb-1">
                {stat.value}
              </dt>
              <dd className="text-sm text-[oklch(0.75_0.015_65)] font-medium uppercase tracking-wide">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
