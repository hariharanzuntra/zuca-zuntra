import { Instagram, Facebook, Twitter, Linkedin, Sparkle } from "lucide-react";

const columns = [
  {
    title: "Clients",
    links: ["Find Professionals", "Instant Booking", "Schedule Booking", "Beauty Services", "Nearby Salons"],
  },
  {
    title: "Providers",
    links: ["Join Zuca", "Provider Dashboard", "Manage Appointments", "Grow Your Business", "Success Stories"],
  },
  {
    title: "Company",
    links: ["About Us", "Careers", "Blog", "Contact Us", "Press"],
  },
  {
    title: "Resources",
    links: ["Help Center", "FAQs", "Booking Guide", "Community", "Support"],
  },
  {
    title: "Legal",
    links: ["Privacy Policy", "Terms of Service", "Security", "Cookies", "Accessibility"],
  },
];

export default function Footer() {
  return (
    <footer className="rounded-t-[2.5rem] bg-white pt-16">
      <div className="mx-auto max-w-container px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr_1fr_1fr]">
          <div>
            <a href="#" className="flex items-center gap-1.5 text-2xl font-extrabold text-gray-900">
              <Sparkle size={20} className="text-brand-blue" /> ZUCA
            </a>
            <p className="mt-3 font-semibold text-brand-blue">
              Beauty booking made simple.
            </p>
            <p className="mt-3 max-w-xs text-sm text-gray-500">
              Discover trusted beauty professionals, book instantly, schedule
              ahead, or visit salons and studios near you.
            </p>
            <div className="mt-5 flex gap-3">
              {[Instagram, Facebook, Twitter, Linkedin].map((Icon, i) => (
                <span
                  key={i}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 text-gray-700"
                >
                  <Icon size={16} />
                </span>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-xs font-bold uppercase tracking-wide text-brand-blue">
                {col.title}
              </p>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-gray-600 hover:text-gray-900">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-gray-100 py-6 text-sm text-gray-500 sm:flex-row">
          <p>© 2026 Zuca. All rights reserved.</p>
          <p className="flex items-center gap-1.5 text-brand-blue">
            <Sparkle size={14} /> Beauty booking, your way.
          </p>
        </div>
      </div>
    </footer>
  );
}
