import { Link } from "react-router-dom";

function ServiceCard({
  num,
  track,
  title,
  description,
  deliverable,
  image,
  spotlight = false,
}) {
  const trackTagStyle = {
    backgroundColor: spotlight ? "#9b7ed6" : "#f3e6d7",
    color: "#1b1526",
  };

  return (
    <article className="bexon-stagger group flex flex-col overflow-hidden rounded-3xl border border-[#1b1526]/12 bg-[#faf4ec] shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#9b7ed6] hover:shadow-xl">
      <>
        <div className="relative h-52 w-full overflow-hidden bg-[#e7d7c5]">
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
            <span
              style={trackTagStyle}
              className="rounded-full px-3 py-1 text-xs font-bold shadow-sm"
            >
              {track}
            </span>
            {spotlight && (
              <span className="rounded-full bg-[#e4ff3b] px-3 py-1 text-xs font-extrabold text-[#1b1526] shadow-sm">
                Most Requested
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
          <div>
            <div className="mb-2 flex items-center justify-between text-xs font-bold text-[#63567a]">
              <span>SERVICE {num}</span>
              <span>{deliverable}</span>
            </div>

            <h3 className="text-xl font-extrabold leading-snug text-[#1b1526]">
              {title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#473d59]">
              {description}
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-[#1b1526]/10 pt-4">
            <Link
              to="/contact"
              className="text-xs font-extrabold uppercase tracking-wider text-[#1b1526] transition group-hover:text-[#6f50b5]"
            >
              Request Scope →
            </Link>
            <span className="h-2 w-2 rounded-full bg-[#9b7ed6] transition-transform duration-300 group-hover:scale-150 group-hover:bg-[#e4ff3b]" />
          </div>
        </div>
      </>
    </article>
  );
}

export default ServiceCard;