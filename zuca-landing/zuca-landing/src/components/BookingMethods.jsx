const methods = [
  {
    number: "01",
    title: "Instant Booking",
    desc: "Need a service right away? Connect with available beauty professionals nearby.",
    reverse: false,
  },
  {
    number: "02",
    title: "Schedule Ahead",
    desc: "Choose your preferred date and time and book appointments that fit your schedule.",
    reverse: true,
  },
  {
    number: "03",
    title: "Visit a Provider",
    desc: "Explore salons and beauty experts near you and book directly at their location.",
    reverse: false,
  },
];

function PhoneCard() {
  return (
    <div className="relative mx-auto w-[280px] rounded-[2.5rem] border-[10px] border-black bg-black shadow-2xl">
      <div className="relative h-[300px] w-full overflow-hidden rounded-t-[1.8rem] bg-gray-800">
        <div className="absolute left-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-black/40 text-white">
          ‹
        </div>
        <div className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-black/40 text-white">
          ♡
        </div>
        <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-black/50 px-2 py-1 text-[10px] text-white">
          <span className="h-1.5 w-1.5 rounded-full bg-green-400" /> Available
          Today
        </div>
      </div>
      <div className="rounded-b-[1.8rem] bg-white px-4 py-4">
        <div className="flex items-center justify-between">
          <p className="font-bold text-gray-900">Sophia Chen</p>
          <p className="text-xs font-semibold text-gray-700">★ 4.9 (248)</p>
        </div>
        <p className="text-xs text-gray-500">Senior Hair Stylist · Lumière Studio</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {["Balayage", "Color Expert", "Precision Cut"].map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-gray-200 px-2 py-1 text-[10px] text-gray-600"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-3 flex gap-4 border-b border-gray-100 text-xs font-medium text-gray-400">
          <span className="rounded-full bg-blue-100 px-3 py-1.5 text-blue-700">
            About
          </span>
          <span className="py-1.5">Services</span>
          <span className="py-1.5">Reviews</span>
        </div>
      </div>
    </div>
  );
}

export default function BookingMethods() {
  return (
    <section className="mx-auto max-w-container px-6 py-20">
      <h2 className="mb-12 text-center text-sm font-extrabold uppercase tracking-wide text-brand-blue">
        Three Ways to Book
      </h2>

      <div className="space-y-8">
        {methods.map((m) => (
          <div
            key={m.number}
            className="relative overflow-hidden rounded-3xl bg-blue-50 px-10 py-12 md:px-16"
          >
            <div
              className={`flex flex-col items-center gap-10 md:flex-row md:justify-between ${
                m.reverse ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className="max-w-sm">
                <span className="mb-4 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-blue text-sm font-bold text-white">
                  {m.number}
                </span>
                <h3 className="text-2xl font-extrabold text-gray-900">
                  {m.title}
                </h3>
                <p className="mt-3 text-gray-500">{m.desc}</p>
              </div>
              <PhoneCard />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
