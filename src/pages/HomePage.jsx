import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import ServiceCard from "../components/ServiceCard";
import { SERVICES_DATA, STUDIO_METRICS, WORK_STEPS } from "../data/siteData";

function HomePage() {
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-fade", {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.from(".hero-photo", {
        scale: 0.96,
        opacity: 0,
        duration: 0.85,
        delay: 0.15,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.from(".bexon-stagger", {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        delay: 0.25,
        ease: "power2.out",
        clearProps: "transform",
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const featuredServices = SERVICES_DATA.slice(0, 3);

  return (
    <div ref={pageRef}>
      {/* Hero Section: Porcelain Beige Canvas + Framed Photo + Purple & Lemon Accents */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-16 sm:px-6 sm:pt-16 sm:pb-24">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <div className="hero-fade inline-flex items-center gap-2 rounded-full border border-[#1b1526]/15 bg-[#faf4ec] px-4 py-1.5 text-xs font-bold text-[#1b1526]">
              <span className="h-2 w-2 rounded-full bg-[#9b7ed6]" />
              Strategy & Digital Advisory
            </div>

            <h1 className="hero-fade text-4xl font-extrabold leading-[1.1] tracking-tight text-[#1b1526] sm:text-5xl lg:text-[3.4rem]">
              Practical strategy for teams ready to{" "}
              <span className="relative inline-block">
                <span className="relative z-10 px-1">grow smart.</span>
                <span className="absolute right-0 bottom-1 left-0 z-0 h-3.5 rounded-sm bg-[#e4ff3b]" />
              </span>
            </h1>

            <p className="hero-fade max-w-lg text-base leading-relaxed text-[#473d59] sm:text-lg">
              Bexon partners with founders and operations leaders to sharpen
              positioning, streamline client journeys, and build fast web
              platforms that convert.
            </p>

            <div className="hero-fade flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/contact"
                className="rounded-full bg-[#e4ff3b] px-7 py-3.5 text-sm font-extrabold text-[#1b1526] shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-[#1b1526] hover:text-[#e4ff3b]"
              >
                Book a Discovery Call
              </Link>
              <Link
                to="/services"
                className="rounded-full border border-[#1b1526]/25 bg-[#faf4ec] px-6 py-3.5 text-sm font-bold text-[#1b1526] transition duration-200 hover:border-[#9b7ed6] hover:bg-[#9b7ed6]/20"
              >
                See Our Services
              </Link>
            </div>

            {/* Subtle Stats Row */}
            <div className="hero-fade grid grid-cols-3 gap-4 border-t border-[#1b1526]/12 pt-6">
              {STUDIO_METRICS.map(({ id, value, label }) => (
                <div key={id}>
                  <p className="text-2xl font-extrabold text-[#1b1526] sm:text-3xl">
                    {value}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#564b6b]">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Editorial Photography Frame */}
          <div className="hero-photo relative lg:col-span-6">
            <div className="overflow-hidden rounded-[2rem] border border-[#1b1526]/15 bg-[#9b7ed6]/30 p-3 shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1100&q=80"
                alt="Bexon strategy and product team collaborating"
                className="h-[360px] w-full rounded-[1.5rem] object-cover sm:h-[440px]"
              />
            </div>

            {/* Floating Testimonial / Note Card */}
            <div className="mt-4 rounded-2xl border border-[#1b1526]/15 bg-[#faf4ec] p-5 shadow-md sm:absolute sm:-bottom-6 sm:left-6 sm:mt-0 sm:max-w-xs">
              <div className="mb-2 flex items-center gap-2">
                <span className="rounded-md bg-[#9b7ed6] px-2 py-0.5 text-[11px] font-bold text-[#1b1526]">
                  Client Note
                </span>
                <span className="text-xs font-semibold text-[#564b6b]">
                  — Northstar Logistics
                </span>
              </div>
              <p className="text-xs leading-relaxed font-medium text-[#1b1526]">
                “Bexon rebuilt our client onboarding flow in six weeks and cut
                support tickets nearly in half.”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Heather Purple Feature Band (Used purposefully as a contrast section) */}
      <section className="border-y border-[#1b1526]/12 bg-[#9b7ed6] py-16 text-[#1b1526] sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="rounded-full bg-[#e4ff3b] px-3 py-1 text-xs font-extrabold uppercase tracking-wider">
                How We Work
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Clear milestones, zero guesswork.
              </h2>
            </div>
            <p className="max-w-md text-sm font-medium text-[#1b1526]/85">
              Every engagement follows a transparent three-stage rhythm so you
              always know what is shipping next.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {WORK_STEPS.map(({ step, title, detail }) => (
              <div
                key={step}
                className="rounded-3xl border border-[#1b1526]/15 bg-[#f3e6d7] p-7 shadow-sm"
              >
                <span className="inline-block rounded-full bg-[#1b1526] px-3 py-1 text-xs font-bold text-[#e4ff3b]">
                  {step}
                </span>
                <h3 className="mt-4 text-xl font-extrabold text-[#1b1526]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#473d59]">
                  {detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Showcase on Porcelain Beige */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#6f50b5]">
              Core Capabilities
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#1b1526] sm:text-4xl">
              Where we create the biggest lift
            </h2>
          </div>

          <Link
            to="/services"
            className="rounded-full border border-[#1b1526] bg-[#faf4ec] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#1b1526] transition hover:bg-[#e4ff3b]"
          >
            View All Services →
          </Link>
        </div>

        <div className="grid gap-7 md:grid-cols-3">
          {featuredServices.map((service) => (
            <ServiceCard key={service.id} {...service} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default HomePage;