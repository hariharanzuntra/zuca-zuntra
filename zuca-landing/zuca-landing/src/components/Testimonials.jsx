import { MessageSquare, Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "Found an amazing stylist near me in under 5 minutes. The booking process was super easy and hassle-free!",
    name: "Priya Sharma",
    city: "Chennai",
  },
  {
    quote:
      "Scheduling appointments has never been easier. I love how I can choose my preferred time and beautician.",
    name: "Ananya Rao",
    city: "Bangalore",
  },
  {
    quote:
      "The beauty professional arrived on time and was very professional. Absolutely loved the experience!",
    name: "Meera",
    city: "Mumbai",
  },
  {
    quote:
      "Best platform to book beauty services at home. Very reliable and the customer support is amazing!",
    name: "Neha Verma",
    city: "Delhi",
  },
];

export default function Testimonials() {
  return (
    <>
      {/* Download App CTA */}
      <section className="mx-6 max-w-container overflow-hidden rounded-3xl bg-blue-100 px-10 py-16 md:mx-auto lg:px-20">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-5xl font-extrabold leading-tight text-gray-900">
              Your Beauty. <span className="text-brand-blue">Your Way.</span>
            </h2>
            <p className="mt-4 max-w-md text-gray-600">
              Whether it's now or later, Zuca makes beauty booking simple and
              convenient.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button className="flex items-center gap-3 rounded-xl bg-black px-5 py-3 text-white">
                <span className="h-6 w-6 rounded bg-gray-300" />
                <span className="text-left leading-tight">
                  <span className="block text-[10px] text-gray-300">download on</span>
                  <span className="block text-sm font-bold">App store</span>
                </span>
              </button>
              <button className="flex items-center gap-3 rounded-xl bg-black px-5 py-3 text-white">
                <span className="h-6 w-6 rounded bg-gray-300" />
                <span className="text-left leading-tight">
                  <span className="block text-[10px] text-gray-300">download on</span>
                  <span className="block text-sm font-bold">google play</span>
                </span>
              </button>
            </div>
          </div>
          <div className="relative flex justify-center">
            <div className="pointer-events-none absolute inset-0 -z-10 rounded-full border border-dashed border-blue-300" />
            <img
              src="/src/assets/download-cta-woman.png"
              alt="Woman with clear skin"
              className="max-h-[380px] object-contain"
            />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-container px-6 py-24">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-4 py-1.5 text-xs font-semibold text-brand-blue">
            <MessageSquare size={14} /> TESTIMONIALS
          </span>
          <h2 className="mt-4 text-4xl font-extrabold text-gray-900 md:text-5xl">
            Loved by thousands
            <br />
            of <span className="text-brand-blue">beauty clients</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-gray-500">
            Real experiences from people who book and trust Zuca for their
            beauty needs.
          </p>
          <div className="mt-6 flex items-center justify-center gap-2 text-sm">
            <span className="flex text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} fill="currentColor" />
              ))}
            </span>
            <span className="font-bold text-gray-900">4.9/5 Rating</span>
            <span className="text-gray-300">|</span>
            <span className="text-gray-500">Based on 10,000+ bookings</span>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-5">
          <div className="md:col-span-1">
            <Quote size={40} className="text-gray-900" fill="currentColor" />
            <h3 className="mt-4 text-2xl font-extrabold text-gray-900">
              What our clients are saying
            </h3>
            <div className="mt-6 flex gap-3">
              <button className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200">
                <ChevronLeft size={18} />
              </button>
              <button className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {testimonials.map((t) => (
            <div key={t.name} className="rounded-2xl border border-gray-100 p-6 shadow-sm md:col-span-1">
              <Quote size={20} className="text-brand-blue" fill="currentColor" />
              <p className="mt-4 text-sm text-gray-600">{t.quote}</p>
              <div className="mt-5 flex text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>
              <div className="mt-3 flex items-center gap-3">
                <span className="h-9 w-9 rounded-full bg-gray-200" />
                <div>
                  <p className="text-sm font-bold text-gray-900">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.city}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
