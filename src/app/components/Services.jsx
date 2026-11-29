const services = [
  {
    icon: "📊",
    title: "Business Strategy",
    color: "from-blue-500 to-blue-700",
    lightColor: "bg-blue-50",
    description:
      "We co-create growth strategies rooted in market intelligence, competitive analysis, and your unique strengths — turning vision into actionable roadmaps.",
    bullets: ["Market entry & expansion", "Competitive positioning", "M&A advisory", "OKR frameworks"],
  },
  {
    icon: "💻",
    title: "Digital Transformation",
    color: "from-sky-500 to-cyan-600",
    lightColor: "bg-sky-50",
    description:
      "From legacy modernisation to AI adoption, we guide your end-to-end digital journey — ensuring technology actually serves your business goals.",
    bullets: ["IT strategy & architecture", "AI & automation", "Cloud migration", "Product digitisation"],
  },
  {
    icon: "⚙️",
    title: "Operations Excellence",
    color: "from-indigo-500 to-purple-600",
    lightColor: "bg-indigo-50",
    description:
      "We redesign processes and supply chains to eliminate waste, improve quality, and dramatically cut time-to-market.",
    bullets: ["Lean & Six Sigma", "Supply chain optimisation", "Process re-engineering", "Cost reduction"],
  },
  {
    icon: "👥",
    title: "Talent & Organisation",
    color: "from-violet-500 to-pink-600",
    lightColor: "bg-violet-50",
    description:
      "Great companies are built on great people. We help you design org structures, build leadership pipelines, and foster cultures that perform.",
    bullets: ["Org design & restructuring", "Leadership development", "Culture transformation", "HR analytics"],
  },
  {
    icon: "📈",
    title: "Financial Advisory",
    color: "from-emerald-500 to-teal-600",
    lightColor: "bg-emerald-50",
    description:
      "Our financial experts help you optimise capital allocation, improve forecasting, and build investor-ready business cases.",
    bullets: ["Financial modelling", "FP&A transformation", "Fundraising support", "Cost benchmarking"],
  },
  {
    icon: "🌍",
    title: "Market Expansion",
    color: "from-amber-500 to-orange-600",
    lightColor: "bg-amber-50",
    description:
      "Whether entering new geographies or verticals, we de-risk and accelerate your expansion with local insight and global perspective.",
    bullets: ["Global market research", "Regulatory navigation", "Partnership brokerage", "Go-to-market planning"],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold mb-4">
            What We Do
          </div>
          <div className="section-divider" />
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-5">
            Services Built for{" "}
            <span className="gradient-text">Real Impact</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Six interconnected practice areas covering every dimension of business performance — from strategy through execution.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s) => (
            <div
              key={s.title}
              className="card-glow group bg-white rounded-2xl border border-gray-100 p-8 flex flex-col gap-4 shadow-sm"
            >
              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-2xl shadow-md`}
              >
                {s.icon}
              </div>

              <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                {s.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">{s.description}</p>

              {/* Bullets */}
              <ul className="mt-2 flex flex-col gap-1.5">
                {s.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className="mt-auto inline-flex items-center gap-1 text-blue-600 font-semibold text-sm hover:gap-2 transition-all"
              >
                Learn more <span>→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
