import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Contact", to: "/contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#1b1526]/10 bg-[#f3e6d7]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link
          to="/"
          className="flex items-center gap-2.5 text-2xl font-extrabold tracking-tight text-[#1b1526]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1b1526] text-sm font-black text-[#e4ff3b]">
            B
          </span>
          <span>Bexon.</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `text-sm font-semibold transition-colors duration-200 ${
                  isActive
                    ? "rounded-full bg-[#e4ff3b] px-3.5 py-1 text-[#1b1526]"
                    : "text-[#3a314a] hover:text-[#1b1526]"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <Link
          to="/contact"
          className="hidden rounded-full bg-[#1b1526] px-5 py-2.5 text-sm font-bold text-[#f3e6d7] transition duration-200 hover:bg-[#9b7ed6] hover:text-[#1b1526] md:inline-block"
        >
          Let&apos;s Talk
        </Link>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="rounded-lg border border-[#1b1526]/15 bg-[#faf4ec] px-3 py-1.5 text-sm font-bold text-[#1b1526] md:hidden"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-[#1b1526]/10 bg-[#faf4ec] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-2.5 text-sm font-semibold ${
                    isActive
                      ? "bg-[#e4ff3b] text-[#1b1526]"
                      : "text-[#1b1526] hover:bg-[#f3e6d7]"
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;