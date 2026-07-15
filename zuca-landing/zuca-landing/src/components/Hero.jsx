import { Zap, MapPin, Calendar, ArrowRight, User } from "lucide-react";

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-brand-bg-light to-white pt-16 pb-10">
      <div className="mx-auto grid max-w-container grid-cols-1 items-center gap-10 px-6 md:grid-cols-2">
        {/* Left content */}
        <div className="max-w-xl">
          <span className="inline-block rounded-full border border-blue-200 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-brand-blue">
            Beauty Booking, Simplified
          </span>

          <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] text-gray-900 md:text-6xl">
            Beauty Booking,
            <br />
            <span className="text-brand-blue">Simplified</span>
          </h1>

          <p className="mt-6 max-w-md text-lg text-gray-500">
            Book beauty professionals instantly, schedule appointments for
            later, or visit trusted providers near you.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button className="flex items-center gap-2 rounded-full bg-brand-blue px-7 py-3.5 font-semibold text-white shadow-md transition hover:bg-brand-blue-dark">
              Get Started
              <ArrowRight size={18} />
            </button>
            <button className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-7 py-3.5 font-semibold text-gray-900 transition hover:bg-gray-50">
              Become a Provider
              <User size={16} />
            </button>
          </div>
        </div>

        {/* Right image + floating cards */}
        <div className="relative flex justify-center">
          <div className="pointer-events-none absolute inset-0 -z-10 [background-image:radial-gradient(circle,_#bfdbfe_1.5px,_transparent_1.5px)] [background-size:16px_16px]" />

          <img
            src="/src/assets/hero-woman.png"
            alt="Woman booking a beauty appointment on her phone"
            className="max-h-[560px] object-contain"
          />

          <div className="absolute left-0 top-[38%] flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-lg">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
              <Zap size={18} fill="currentColor" />
            </span>
            <div>
              <p className="text-sm font-bold text-gray-900">Instant Booking</p>
              <p className="text-xs text-gray-500">Available now</p>
            </div>
          </div>

          <div className="absolute right-0 top-[48%] flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-lg">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
              <MapPin size={18} />
            </span>
            <div>
              <p className="text-sm font-bold text-gray-900">Visit a Provider</p>
              <p className="text-xs text-gray-500">Near you</p>
            </div>
          </div>

          <div className="absolute bottom-[8%] left-[8%] flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-lg">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
              <Calendar size={18} />
            </span>
            <div>
              <p className="text-sm font-bold text-gray-900">Schedule Ahead</p>
              <p className="text-xs text-gray-500">Pick a time that suits you</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
