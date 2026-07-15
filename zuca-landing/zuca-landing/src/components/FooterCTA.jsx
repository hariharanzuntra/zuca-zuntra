import { Star, Zap, Calendar, ShieldCheck, ArrowRight } from "lucide-react";

const highlights = [
  {
    icon: Zap,
    title: "Instant Booking",
    desc: "Book in minutes",
  },
  {
    icon: Calendar,
    title: "Trusted Professionals",
    desc: "Verified & reviewed",
  },
  {
    icon: ShieldCheck,
    title: "Secure & Easy",
    desc: "Safe payments",
  },
];

export default function FooterCTA() {
  return (
    <section className="bg-gradient-to-b from-blue-50 to-blue-100/60 pt-24 pb-16">
      <div className="mx-auto max-w-container px-6">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-brand-blue">
          <Star size={14} fill="currentColor" /> Get Started With Zuca
        </span>
        <h2 className="mt-4 text-5xl font-extrabold leading-tight text-gray-900 md:text-6xl">
          Your beauty, your schedule,
          <br />
          <span className="text-brand-blue">your way.</span>
        </h2>
        <p className="mt-5 max-w-xl text-gray-500">
          Book instantly, schedule ahead, or visit top salons and
          professionals near you. Beauty booking made simple.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <button className="flex items-center gap-2 rounded-full bg-brand-blue px-7 py-3.5 font-semibold text-white shadow-md transition hover:bg-brand-blue-dark">
            Book Now
            <ArrowRight size={18} />
          </button>
          <button className="flex items-center gap-2 rounded-full border border-blue-200 bg-transparent px-7 py-3.5 font-semibold text-brand-blue transition hover:bg-white/40">
            Explore Services
            <ArrowRight size={18} />
          </button>
        </div>

        <div className="mt-16 flex flex-col gap-8 border-t border-blue-200/60 pt-8 sm:flex-row sm:justify-center sm:gap-16">
          {highlights.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-200/50 text-brand-blue">
                <Icon size={20} />
              </span>
              <div>
                <p className="text-sm font-bold text-gray-900">{title}</p>
                <p className="text-xs text-gray-500">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
