export default function Navbar() {
  const links = ["Home", "About us", "Career", "Help center", "Blog"];

  return (
    <header className="sticky top-4 z-50 mx-auto max-w-container px-6">
      <nav className="flex items-center justify-between rounded-full border border-blue-200/60 bg-white px-6 py-3 shadow-[0_2px_20px_rgba(37,99,235,0.08)]">
        <a href="#" className="text-2xl font-extrabold tracking-tight text-brand-blue">
          Zuca
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link, i) => (
            <li key={link}>
              <a
                href="#"
                className={
                  i === 0
                    ? "text-sm font-semibold text-brand-blue"
                    : "text-sm font-medium text-gray-600 hover:text-gray-900"
                }
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        <button className="rounded-full bg-brand-blue px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-blue-dark">
          Get Started
        </button>
      </nav>
    </header>
  );
}
