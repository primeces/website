const footerLinks = {
  Services: [
    "Business Strategy",
    "Digital Transformation",
    "Operations Excellence",
    "Talent & Organisation",
    "Financial Advisory",
    "Market Expansion",
  ],
  Company: ["About Us", "Leadership Team", "Careers", "Press & Media", "Case Studies", "Blog"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
};

const socials = [
  { name: "LinkedIn", href: "#", icon: "in" },
  { name: "Twitter", href: "#", icon: "𝕏" },
  { name: "YouTube", href: "#", icon: "▶" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white">
      {/* CTA Banner */}
      <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-sky-500 py-14 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-2xl md:text-4xl font-extrabold mb-4">
            Ready to unlock your business potential?
          </h3>
          <p className="text-blue-100/90 mb-8 text-lg max-w-xl mx-auto">
            Join 500+ companies that trust Primeces to deliver the strategy, technology, and operations results that move the needle.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-blue-700 font-bold text-base hover:bg-blue-50 transition-all shadow-xl hover:scale-105"
          >
            Get Your Free Strategy Call →
          </a>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-sky-400 flex items-center justify-center">
                <span className="text-white font-bold">P</span>
              </div>
              <span className="text-2xl font-extrabold text-white tracking-tight">
                prime<span className="text-sky-400">ces</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
              Primeces is a full-spectrum management consultancy delivering measurable impact across strategy, technology, and operations.
            </p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  aria-label={s.name}
                  className="w-9 h-9 rounded-lg bg-white/8 hover:bg-blue-600 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-all text-sm font-bold"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">{heading}</h4>
              <ul className="space-y-2.5">
                {links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <span>© {new Date().getFullYear()} Primeces Consulting Ltd. All rights reserved.</span>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
