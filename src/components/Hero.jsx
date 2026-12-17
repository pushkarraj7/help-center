import { useState } from "react";
import logo from "../assets/Asset 12.png";

export default function Hero() {
  const [query, setQuery] = useState("");
  const canSearch = query.trim().length > 0;

  function handleSubmit(event) {
    event.preventDefault();
    if (!canSearch) return;
    // Later: call the backend  GET /api/help/search?q=...
    console.log("search for:", query.trim());
  }

  return (
    <section className="snap-section hero-bg flex min-h-[calc(100svh-72px)] w-full flex-col items-center justify-center px-4 py-12 text-center sm:px-6">
      <img
        className="animate-logo-spin mb-5 h-14 w-14 object-contain sm:mb-6 sm:h-20 sm:w-20"
        src={logo}
        alt="Arazen"
      />
      <h1 className="mb-3 font-['Sora'] text-[clamp(30px,4.4vw,58px)] font-semibold leading-tight">
        Welcome to the{" "}
        <span className="animate-character">Arazen Help Centre</span>
      </h1>
      <p className="mb-8 max-w-xl text-base text-[#65676b] sm:text-lg">
        Find step-by-step guides for your inbox, campaigns, automations and
        more.
      </p>

      <form
        className="mx-auto flex w-full max-w-[1100px] items-center gap-3 rounded-full border border-orange-100 bg-white py-2 pr-2 pl-5 text-muted shadow-[0_16px_40px_rgba(255,138,0,0.16)] transition focus-within:border-orange-400 focus-within:ring-4 focus-within:ring-orange-200/60 sm:py-3 sm:pr-3 sm:pl-7"
        onSubmit={handleSubmit}
        role="search"
      >
        <svg
          className="shrink-0 text-[#65676b]"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
        </svg>
        <input
          className="min-w-0 flex-1 bg-transparent text-base text-ink placeholder:text-[#65676b] outline-none sm:text-[17px]"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Ask Arazen support assistant a question"
          aria-label="Search the help centre"
        />
        <button
          className="cursor-pointer rounded-full bg-gradient-to-r from-[#ff8a00] to-[#d23245] px-6 py-2.5 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none disabled:hover:translate-y-0 sm:px-9 sm:py-3.5 sm:text-base"
          type="submit"
          disabled={!canSearch}
        >
          Search
        </button>
      </form>
      <div className="mt-6 flex flex-wrap justify-center gap-2.5">
        {[
          "Inbox",
          "WhatsApp",
          "Campaigns",
          "Automations",
          "Files",
          "Workspaces",
        ].map((topic) => (
          <button
            key={topic}
            type="button"
            onClick={() => setQuery(topic)}
            className="cursor-pointer rounded-full border border-gray-200 bg-white/80 px-4 py-2 text-sm text-[#56575d] transition hover:border-orange-400 hover:text-[#d26f00]"
          >
            {topic}
          </button>
        ))}
      </div>
    </section>
  );
}
