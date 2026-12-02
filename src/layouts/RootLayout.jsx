import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import gsap from "gsap";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function RootLayout() {
  const { pathname } = useLocation();
  const routeRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        routeRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.45, ease: "power2.out", clearProps: "transform" }
      );
    }, routeRef);

    return () => ctx.revert();
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-[#f3e6d7] text-[#1b1526]">
      <Navbar />
      <main className="flex-1">
        <div ref={routeRef}>
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default RootLayout;