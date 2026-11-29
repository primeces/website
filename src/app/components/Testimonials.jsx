const testimonials = [
  {
    name: "James Whitfield",
    title: "CEO, Meridian Logistics",
    avatar: "JW",
    color: "from-blue-500 to-blue-700",
    stars: 5,
    quote:
      "Primeces transformed our entire supply chain in six months. The team didn't just present slides — they were on the ground with us, solving real problems. Revenue per shipment improved by 28%.",
  },
  {
    name: "Anika Patel",
    title: "CTO, FinScope Analytics",
    avatar: "AP",
    color: "from-violet-500 to-purple-700",
    stars: 5,
    quote:
      "The digital transformation roadmap they built for us was precise, practical, and delivered on time. We migrated 15 legacy systems to cloud with zero downtime. Absolutely exceptional execution.",
  },
  {
    name: "Carlos Mendez",
    title: "VP Operations, RetailForce",
    avatar: "CM",
    color: "from-emerald-500 to-teal-700",
    stars: 5,
    quote:
      "Within two quarters of engaging Primeces, our EBITDA margins improved by 9 points. Their operations team found inefficiencies we had been living with for years and eliminated them quickly.",
  },
  {
    name: "Sarah Kim",
    title: "Founder, GrowthHive",
    avatar: "SK",
    color: "from-amber-500 to-orange-600",
    stars: 5,
    quote:
      "As a Series A startup we needed a strategic partner who understood both growth and capital efficiency. Primeces helped us build the financial model that closed our $8M round in 60 days.",
  },
  {
    name: "David Osei",
    title: "MD, Continents Capital",
    avatar: "DO",
    color: "from-pink-500 to-rose-600",
    stars: 5,
    quote:
      "Their market expansion analysis for West Africa was the most thorough we've ever received from any consulting firm. The on-ground research was invaluable and saved us from two costly missteps.",
  },
  {
    name: "Lin Wei",
    title: "CHRO, PacificEdge Corp",
    avatar: "LW",
    color: "from-sky-500 to-cyan-700",
    stars: 5,
    quote:
      "The talent transformation program Primeces designed fundamentally changed how we develop leaders. Employee engagement scores went from 61% to 89% in under a year. Remarkable.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold mb-4">
            Client Stories
          </div>
          <div className="section-divider" />
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-5">
            What Our Clients{" "}
            <span className="gradient-text">Say About Us</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-xl mx-auto">
            Don't take our word for it — hear directly from the leaders we've partnered with.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="card-glow bg-white rounded-2xl p-8 flex flex-col gap-4 border border-gray-100 shadow-sm relative overflow-hidden"
            >
              {/* Quote mark */}
              <div className="absolute top-4 right-6 text-7xl text-blue-50 font-serif leading-none select-none">
                "
              </div>

              {/* Stars */}
              <div className="flex gap-0.5">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <span key={i} className="text-amber-400 text-sm">★</span>
                ))}
              </div>

              <p className="text-gray-600 text-sm leading-relaxed flex-1 relative z-10">
                "{t.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-50">
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                  <div className="text-gray-400 text-xs">{t.title}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
