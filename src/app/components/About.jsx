const values = [
  { icon: "🎯", title: "Impact-First", desc: "Every recommendation is tied to measurable business outcomes, not just deliverables." },
  { icon: "🤝", title: "True Partnership", desc: "We embed with your teams — not just advise from the sideline." },
  { icon: "🧠", title: "Deep Expertise", desc: "Consultants with real industry experience across 20+ sectors." },
  { icon: "⚡", title: "Speed to Value", desc: "Agile delivery models that get you results in weeks, not years." },
];

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      {/* Decorative circle */}
      <div className="absolute -right-32 top-0 w-96 h-96 rounded-full bg-blue-50/60 blur-3xl" />
      <div className="absolute -left-32 bottom-0 w-80 h-80 rounded-full bg-sky-50/60 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left copy */}
          <div>
            <div className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold mb-4">
              Who We Are
            </div>
            <div className="section-divider" style={{ margin: "0 0 1.5rem" }} />
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
              We Are the{" "}
              <span className="gradient-text">Strategic Edge</span>{" "}
              Your Business Needs
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-6">
              Founded on the belief that great consulting is built on genuine partnership, Primeces has spent over 15 years helping businesses from ambitious start-ups to Fortune 500 enterprises navigate complexity and achieve breakout growth.
            </p>
            <p className="text-gray-500 text-base leading-relaxed mb-10">
              Our team of 200+ senior consultants brings hands-on experience across strategy, technology, finance, and people operations. We don't just hand you a report — we roll up our sleeves and work alongside you until the results are real.
            </p>

            {/* Value props */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {values.map((v) => (
                <div key={v.title} className="flex items-start gap-3 p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
                  <span className="text-2xl">{v.icon}</span>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm mb-1">{v.title}</div>
                    <div className="text-gray-500 text-xs leading-relaxed">{v.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right visual */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 p-10 shadow-2xl shadow-blue-200/60">
              {/* Decorative circles */}
              <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-sky-400/20" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full bg-blue-300/20" />

              <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-4 p-4 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white text-xl font-bold">A</div>
                  <div>
                    <div className="text-white font-semibold">Priya Sharma</div>
                    <div className="text-blue-200 text-sm">CEO, TechVenture India</div>
                    <div className="text-blue-100/70 text-xs mt-1">"Primeces tripled our ARR in 18 months."</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white text-xl font-bold">B</div>
                  <div>
                    <div className="text-white font-semibold">Marcus Allen</div>
                    <div className="text-blue-200 text-sm">COO, GlobalTrade Co</div>
                    <div className="text-blue-100/70 text-xs mt-1">"Cut our ops costs by 32% in one quarter."</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center text-white text-xl font-bold">C</div>
                  <div>
                    <div className="text-white font-semibold">Sofia Rodrigues</div>
                    <div className="text-blue-200 text-sm">Founder, NovaBuild</div>
                    <div className="text-blue-100/70 text-xs mt-1">"Raised \$12M using their fundraising framework."</div>
                  </div>
                </div>

                <div className="mt-4 p-5 bg-white rounded-2xl text-center shadow-lg">
                  <div className="text-3xl font-extrabold text-blue-600 mb-1">4.9★</div>
                  <div className="text-gray-500 text-sm">Average client satisfaction</div>
                  <div className="flex justify-center gap-1 mt-2">
                    {[1,2,3,4,5].map(i => (
                      <span key={i} className="text-amber-400 text-sm">★</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
