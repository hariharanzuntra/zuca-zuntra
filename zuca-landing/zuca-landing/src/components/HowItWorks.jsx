import { Search, User, Calendar, Smile, ArrowRight, Sparkles } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Choose Your Service",
    desc: "Pick the service you need and tell us your preferences.",
  },
  {
    icon: User,
    title: "Select a Professional",
    desc: "Browse and choose from trusted beauty experts near you.",
  },
  {
    icon: Calendar,
    title: "Book & Confirm",
    desc: "Choose your date and time, review the details and confirm your booking.",
  },
  {
    icon: Smile,
    title: "Relax & Enjoy",
    desc: "Sit back, relax and enjoy your professional beauty experience.",
  },
];

const momentCards = [
  {
    title: "Instant Booking",
    bg: "bg-violet-100",
    img: "/src/assets/instant-booking.png",
  },
  {
    title: "Planned Self-Care",
    bg: "bg-emerald-100",
    img: "/src/assets/planned-self-care.png",
  },
  {
    title: "Find Salons",
    bg: "bg-blue-100",
    img: "/src/assets/find-salons.png",
  },
  {
    title: "Verified Professionals",
    bg: "bg-rose-100",
    img: "/src/assets/verified-professionals.png",
  },
];

const cardDesc =
  "Need a makeup artist, hairstylist, or beauty professional right now? Connect with available experts";

export default function HowItWorks() {
  return (
    <section className="mx-auto max-w-container px-6 py-20">
      {/* Steps */}
      <p className="text-center text-sm font-extrabold uppercase tracking-wide text-brand-blue">
        How It Works
      </p>
      <h2 className="mt-2 text-center text-4xl font-extrabold text-gray-900">
        Book in <span className="font-serif italic text-brand-blue">4 simple steps</span>
      </h2>

      <div className="mt-16 grid grid-cols-2 gap-y-10 md:grid-cols-4 md:gap-x-6">
        {steps.map(({ icon: Icon, title, desc }, i) => (
          <div key={title} className="relative flex flex-col items-center text-center">
            {i < steps.length - 1 && (
              <div className="absolute left-1/2 top-8 hidden h-px w-full border-t border-dashed border-gray-300 md:block" />
            )}
            <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-gray-200 bg-white">
              <span className="absolute -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-brand-blue text-[10px] font-bold text-white">
                {i + 1}
              </span>
              <Icon size={22} className="text-brand-blue" />
            </div>
            <h4 className="mt-4 font-bold text-gray-900">{title}</h4>
            <p className="mt-1 max-w-[200px] text-sm text-gray-500">{desc}</p>
          </div>
        ))}
      </div>

      {/* Beauty moment */}
      <div className="mt-28 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 px-4 py-1.5 text-xs font-semibold text-violet-600">
          <Sparkles size={14} /> WHY CHOOSE ZUCA
        </span>
        <h3 className="mt-4 text-4xl font-extrabold text-gray-900 md:text-5xl">
          Everything you need for every
          <br />
          <span className="text-violet-600">beauty moment</span>
        </h3>
        <p className="mx-auto mt-4 max-w-xl text-gray-500">
          From last-minute appointments to planned self-care sessions, Zuca
          helps you book beauty services the way you want.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {momentCards.map((c) => (
          <div key={c.title} className={`rounded-3xl ${c.bg} p-6`}>
            <div className="flex items-start justify-between">
              <h4 className="text-xl font-bold text-gray-900">{c.title}</h4>
              <button className="flex h-9 w-9 items-center justify-center rounded-full bg-white/70 text-gray-900">
                <ArrowRight size={16} />
              </button>
            </div>
            <div className="mt-6 h-36 overflow-hidden rounded-2xl">
              <img src={c.img} alt={c.title} className="h-full w-full object-cover" />
            </div>
            <p className="mt-5 text-sm text-gray-600">{cardDesc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
