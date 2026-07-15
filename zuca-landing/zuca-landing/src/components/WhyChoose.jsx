import { ShieldCheck, Calendar, Wallet, Lock, User, Sparkles } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    bg: "bg-violet-100",
    color: "text-violet-600",
    title: "Trusted Professionals",
    desc: "We verify every professional to ensure quality, safety, and reliability you can count on.",
  },
  {
    icon: Calendar,
    bg: "bg-amber-100",
    color: "text-amber-600",
    title: "Flexible Scheduling",
    desc: "Book when and where it suits you. Choose your preferred date and time with ease.",
  },
  {
    icon: Wallet,
    bg: "bg-emerald-100",
    color: "text-emerald-600",
    title: "Transparent Pricing",
    desc: "Know exactly what you'll pay before you book. No hidden charges, ever.",
  },
  {
    icon: Lock,
    bg: "bg-blue-100",
    color: "text-blue-600",
    title: "Secure Payments",
    desc: "Enjoy safe and secure transactions with multiple trusted payment options.",
  },
  {
    icon: User,
    bg: "bg-rose-100",
    color: "text-rose-600",
    title: "Personalized Experience",
    desc: "Get recommendations and services tailored to your preferences and style.",
  },
  {
    icon: Sparkles,
    bg: "bg-indigo-100",
    color: "text-indigo-600",
    title: "Seamless Booking",
    desc: "From discovery to appointment, we make every step simple and hassle-free.",
  },
];

export default function WhyChoose() {
  return (
    <section className="mx-auto max-w-container px-6 py-20">
      <h2 className="mb-10 text-center text-sm font-extrabold uppercase tracking-wide text-brand-blue">
        Why Choose Zuca
      </h2>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="flex flex-col justify-center rounded-3xl bg-blue-50 p-10">
          <h3 className="text-4xl font-extrabold leading-tight text-gray-900">
            Everything you need for a{" "}
            <span className="font-serif italic text-brand-blue">
              better beauty experience
            </span>
          </h3>
          <p className="mt-4 max-w-md text-gray-500">
            Zuca brings together trusted professionals, smart technology, and
            personalized care — all in one place.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-3xl bg-gray-50">
          <img
            src="/src/assets/why-choose-woman.png"
            alt="Woman checking her phone"
            className="h-full w-full object-cover"
          />
          <div className="absolute left-6 top-1/2 flex -translate-y-1/2 items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-lg">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
              <User size={18} />
            </span>
            <div>
              <p className="text-sm font-bold text-gray-900">Visit a Provider</p>
              <p className="text-xs text-gray-500">Near you</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
        {features.map(({ icon: Icon, bg, color, title, desc }) => (
          <div key={title} className={`rounded-3xl ${bg} p-8`}>
            <span className={`mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/60 ${color}`}>
              <Icon size={20} />
            </span>
            <h4 className="text-lg font-bold text-gray-900">{title}</h4>
            <p className="mt-2 text-sm text-gray-600">{desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-4 rounded-3xl bg-gradient-to-r from-amber-100 via-white to-violet-100 p-8">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-lg font-bold text-white">
          Z
        </span>
        <div>
          <h4 className="text-lg font-bold text-gray-900">Everything in One Place</h4>
          <p className="text-sm text-gray-600">
            Discover, book, pay, and manage your appointments — everything you
            need, all in one seamless experience.
          </p>
        </div>
      </div>
    </section>
  );
}
