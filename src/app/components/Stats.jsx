"use client";
import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 500, suffix: "+", label: "Clients Served", icon: "🏢", color: "text-blue-600" },
  { value: 15, suffix: "+", label: "Years of Excellence", icon: "📅", color: "text-sky-600" },
  { value: 94, suffix: "%", label: "Client Retention Rate", icon: "🤝", color: "text-indigo-600" },
  { value: 1200, suffix: "+", label: "Projects Delivered", icon: "✅", color: "text-violet-600" },
  { value: 32, suffix: "%", label: "Avg Cost Reduction", icon: "💰", color: "text-emerald-600" },
  { value: 200, suffix: "+", label: "Expert Consultants", icon: "🧠", color: "text-amber-600" },
];

function CountUp({ to, suffix, inView }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
    const step = to / (duration / 16);
    const timer = setInterval(() => {
      start = Math.min(start + step, to);
      setVal(Math.floor(start));
      if (start >= to) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, to]);
  return <span>{val}{suffix}</span>;
}

export default function Stats() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="stats" ref={ref} className="py-24 md:py-32 hero-gradient relative overflow-hidden">
      {/* Decorative grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.5) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-sky-300 text-sm font-semibold mb-4">
            By the Numbers
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
            Proven{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-300">
              Track Record
            </span>
          </h2>
          <p className="text-blue-100/70 text-lg max-w-xl mx-auto">
            Numbers that speak for themselves — built on trust, delivered through expertise.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {stats.map((s) => (
            <div
              key={s.label}
              className="group flex flex-col items-center text-center p-8 bg-white/8 hover:bg-white/14 rounded-2xl border border-white/15 backdrop-blur-sm transition-all hover:scale-105 hover:border-white/30"
            >
              <span className="text-4xl mb-3">{s.icon}</span>
              <div className="text-4xl md:text-5xl font-extrabold text-white mb-2">
                <CountUp to={s.value} suffix={s.suffix} inView={inView} />
              </div>
              <div className="text-blue-200/80 text-sm font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
