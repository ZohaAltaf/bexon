import { useState } from "react";

function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [brief, setBrief] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSent(true);
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="grid items-stretch gap-8 overflow-hidden rounded-[2rem] border border-[#1b1526]/15 bg-[#faf4ec] shadow-md lg:grid-cols-12">
        {/* Left Visual & Direct Info Panel */}
        <div className="flex flex-col justify-between bg-[#9b7ed6] p-8 text-[#1b1526] sm:p-10 lg:col-span-5">
          <div>
            <span className="rounded-full bg-[#e4ff3b] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider">
              Start a Conversation
            </span>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight">
              Tell us what you&apos;re building.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#1b1526]/85">
              Share a quick overview of your goals and timeline. One of our
              partners will reply within one business day.
            </p>
          </div>

          <div className="my-6 overflow-hidden rounded-2xl border border-[#1b1526]/15">
            <img
              src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=900&q=80"
              alt="Bexon client consultation meeting"
              className="h-44 w-full object-cover"
            />
          </div>

          <div className="space-y-1 text-xs font-bold">
            <p>hello@bexonstudio.com</p>
            <p className="text-[#1b1526]/80">Mon – Fri • 9:00 AM – 6:00 PM</p>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="p-8 sm:p-10 lg:col-span-7">
          {sent ? (
            <div className="flex h-full flex-col justify-center rounded-2xl border border-[#1b1526]/12 bg-[#f3e6d7] p-8">
              <span className="w-fit rounded-full bg-[#e4ff3b] px-3 py-1 text-xs font-extrabold text-[#1b1526]">
                Sent
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-[#1b1526]">
                Thanks, {name}. We&apos;ve got your note.
              </h2>
              <p className="mt-2 text-sm text-[#473d59]">
                We&apos;ll reach out to <span className="font-bold">{email}</span>{" "}
                shortly with available times for an intro call.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setName("");
                  setEmail("");
                  setBrief("");
                }}
                className="mt-6 w-fit rounded-full bg-[#1b1526] px-5 py-2.5 text-xs font-bold text-[#f3e6d7]"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#1b1526]">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Sara Ahmed"
                  className="w-full rounded-xl border border-[#1b1526]/20 bg-[#f3e6d7]/70 px-4 py-3 text-sm text-[#1b1526] outline-none transition focus:border-[#9b7ed6] focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#1b1526]">
                  Work Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="sara@company.com"
                  className="w-full rounded-xl border border-[#1b1526]/20 bg-[#f3e6d7]/70 px-4 py-3 text-sm text-[#1b1526] outline-none transition focus:border-[#9b7ed6] focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#1b1526]">
                  How Can We Help?
                </label>
                <textarea
                  rows="4"
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  placeholder="Tell us a bit about your project, team size, or target launch date..."
                  className="w-full rounded-xl border border-[#1b1526]/20 bg-[#f3e6d7]/70 px-4 py-3 text-sm text-[#1b1526] outline-none transition focus:border-[#9b7ed6] focus:bg-white"
                />
              </div>

              <button
                type="submit"
                className="rounded-full bg-[#e4ff3b] px-7 py-3.5 text-sm font-extrabold text-[#1b1526] shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-[#1b1526] hover:text-[#e4ff3b]"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default ContactPage;