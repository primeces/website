const steps = [
  {
    num: "01",
    title: "Discovery Call",
    desc: "We start with a focused 45-minute conversation to understand your challenges, goals, and current situation — no cost, no commitment.",
    icon: "🔍",
  },
  {
    num: "02",
    title: "Diagnostic & Proposal",
    desc: "Our team conducts a rapid assessment and delivers a clear proposal: scope, timeline, expected ROI, and team composition.",
    icon: "📋",
  },
  {
    num: "03",
    title: "Embedded Delivery",
    desc: "We work alongside your team in agile sprints — iterating fast, sharing insights continuously, and adjusting to what the data tells us.",
    icon: "⚡",
  },
  {
    num: "04",
    title: "Measurable Results",
    desc: "Every engagement ends with clear metrics tied to your original goals, plus a roadmap for sustaining and compounding the gains we've made together.",
    icon: "📈",
  },
];

export default function Process() {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold mb-4">
            How It Works
          </div>
          <div className="section-divider" />
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-5">
            Our Proven{" "}
            <span className="gradient-text">4-Step Process</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-xl mx-auto">
            Simple, transparent, and built to deliver value from day one.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-blue-200 via-blue-400 to-blue-200" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <div key={s.num} className="relative flex flex-col items-center text-center group">
                {/* Circle */}
                <div className="relative z-10 w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-sky-500 flex items-center justify-center text-2xl shadow-lg shadow-blue-200 mb-5 group-hover:scale-110 transition-transform">
                  {s.icon}
                </div>
                {/* Number badge */}
                <div className="absolute top-0 right-[calc(50%-2.5rem)] -translate-y-1/4 w-6 h-6 rounded-full bg-blue-100 border-2 border-blue-400 flex items-center justify-center text-blue-700 text-xs font-bold">
                  {i + 1}
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {s.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-full transition-all shadow-lg shadow-blue-200 hover:shadow-blue-300 hover:scale-105 text-base"
          >
            Start Your Journey Today →
          </a>
        </div>
      </div>
    </section>
  );
}
