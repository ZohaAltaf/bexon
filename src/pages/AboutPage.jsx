import { STUDIO_METRICS } from "../data/siteData";

function AboutPage() {
  return (
    <section className="mx-auto max-w-6xl space-y-14 px-4 py-14 sm:px-6 sm:py-20">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-6">
          <span className="inline-block rounded-full bg-[#9b7ed6]/30 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#1b1526]">
            About Bexon
          </span>
          <h1 className="text-3xl font-extrabold leading-tight text-[#1b1526] sm:text-5xl">
            Built by strategists and engineers who care about craft.
          </h1>
          <p className="text-base leading-relaxed text-[#473d59]">
            Too many consultancies hand over 80-page slide decks that gather
            dust, while dev shops build features without business context. We
            started Bexon to bring both under one roof.
          </p>
          <p className="text-base leading-relaxed text-[#473d59]">
            From early positioning workshops to production web launches, we
            work side-by-side with your team in focused weekly sprints.
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-[2rem] border border-[#1b1526]/15 bg-[#faf4ec] p-3 shadow-md">
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1100&q=80"
              alt="Bexon leadership review session"
              className="h-[340px] w-full rounded-[1.5rem] object-cover sm:h-[400px]"
            />
          </div>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        {STUDIO_METRICS.map(({ id, value, label }) => (
          <div
            key={id}
            className="rounded-3xl border border-[#1b1526]/12 bg-[#faf4ec] p-7 shadow-sm"
          >
            <p className="text-4xl font-extrabold text-[#1b1526]">{value}</p>
            <div className="mt-3 h-1.5 w-12 rounded-full bg-[#9b7ed6]" />
            <p className="mt-3 text-sm font-semibold text-[#473d59]">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default AboutPage;