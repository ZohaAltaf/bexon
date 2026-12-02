import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="border-t border-[#1b1526]/15 bg-[#1b1526] text-[#f3e6d7]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-2xl font-black">
            <span>Bexon</span>
            <span className="h-2.5 w-2.5 rounded-full bg-[#e4ff3b]" />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#dfd2e8]">
            Bold editorial digital experiences with smooth motion and structured
            React architecture.
          </p>
        </div>

        <div>
          <p className="mb-3 text-xs font-extrabold uppercase tracking-widest text-[#e4ff3b]">
            Explore
          </p>
          <ul className="space-y-2 text-sm font-medium">
            <li><Link to="/" className="transition hover:text-[#e4ff3b]">Home</Link></li>
            <li><Link to="/about" className="transition hover:text-[#e4ff3b]">About</Link></li>
            <li><Link to="/services" className="transition hover:text-[#e4ff3b]">Services</Link></li>
            <li><Link to="/contact" className="transition hover:text-[#e4ff3b]">Contact</Link></li>
          </ul>
        </div>

        <div>
          <p className="mb-3 text-xs font-extrabold uppercase tracking-widest text-[#9b7ed6]">
            Theme & Stack
          </p>
          <p className="text-sm text-[#dfd2e8]">
            Porcelain Beige • Heather Purple • Electric Lemon
          </p>
          <p className="mt-1 text-xs text-[#b7a7c9]">
            React • GSAP • createBrowserRouter
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-[#c7b8d6]">
        © {new Date().getFullYear()} Bexon. Built with React & GSAP.
      </div>
    </footer>
  );
}

export default Footer;