import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ServiceCard from "../components/ServiceCard";
import { SERVICES_DATA } from "../data/siteData";

const TABS = ["All", "Strategy", "Engineering", "Brand"];

function ServicesPage() {
  const [activeTab, setActiveTab] = useState("All");
  const gridRef = useRef(null);

  const visibleServices =
    activeTab === "All"
      ? SERVICES_DATA
      : SERVICES_DATA.filter((item) => item.track === activeTab);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".bexon-stagger",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [activeTab]);

  return (
    <section
      ref={gridRef}
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#6f50b5]">
            Services
          </span>
          <h1 className="mt-2 text-3xl font-extrabold text-[#1b1526] sm:text-5xl">
            Focused engagements, clear deliverables.
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                activeTab === tab
                  ? "bg-[#e4ff3b] text-[#1b1526] ring-1 ring-[#1b1526]"
                  : "border border-[#1b1526]/15 bg-[#faf4ec] text-[#3a314a] hover:border-[#9b7ed6]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {visibleServices.length > 0 ? (
        <div className="grid gap-7 sm:grid-cols-2">
          {visibleServices.map((service) => (
            <ServiceCard key={service.id} {...service} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-[#1b1526]/12 bg-[#faf4ec] p-10 text-center text-sm font-semibold text-[#473d59]">
          No services listed under {activeTab} right now.
        </div>
      )}
    </section>
  );
}

export default ServicesPage;