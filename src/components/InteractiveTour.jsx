import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Lightbulb,
  MousePointerClick,
  Play,
} from "lucide-react";

export default function InteractiveTour({ tour }) {
  const [screenIdx, setScreenIdx] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [started, setStarted] = useState(false);

  const [ratios, setRatios] = useState({});
  const ratio = ratios[screenIdx] ?? 16 / 9;

  const screen = tour.screens[screenIdx];
  const spots = screen.spots;
  const spot = spots[activeIdx];
  const viewRef = useRef(null);

  useEffect(() => {
    const el = viewRef.current;
    if (!el) return;
    el.scrollTo({
      left: ((spot.x + spot.w / 2) / 100) * el.scrollWidth - el.clientWidth / 2,
      behavior: "smooth",
    });
  }, [spot]);
  const tips = spot.tips?.length
    ? spot.tips
    : ["Click the highlighted area on the screenshot to try it yourself."];

  const changeScreen = (i) => {
    setScreenIdx(i);
    setActiveIdx(0);
  };

  return (
    <section className="mb-12">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-xl font-semibold text-brand-gray">
            <MousePointerClick className="h-5 w-5 text-brand-orange" />
            Interactive tour
          </h2>
          <p className="text-sm text-gray-500">
            {started
              ? "Use the arrows to move through each step."
              : "Start the tour to explore this screen step by step."}
          </p>
        </div>
        <div className="no-scrollbar flex w-full gap-1 overflow-x-auto rounded-full bg-gray-100 p-1 sm:w-auto sm:max-w-full">
          {tour.screens.map((s, i) => (
            <button
              key={s.label}
              onClick={() => changeScreen(i)}
              className={`shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition ${
                i === screenIdx
                  ? "bg-white text-brand-purple shadow-sm"
                  : "text-gray-500 hover:text-brand-gray"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-stretch">
        {/* Screenshot */}
        <div
          className={`relative w-full min-w-0 transition-[width] duration-700 ease-in-out motion-reduce:transition-none ${
            started ? "lg:w-2/3" : "lg:w-full"
          }`}
        >
          <div
            ref={viewRef}
            className="no-scrollbar overflow-x-auto rounded-3xl"
          >
            <div
              className="relative w-[180%] sm:w-full overflow-hidden rounded-3xl border border-gray-200 bg-gray-50 shadow-lg shadow-brand-purple/10"
              style={{ aspectRatio: ratio }}
            >
              <img
                key={screenIdx}
                src={screen.image}
                alt={screen.label}
                draggable={false}
                onLoad={(e) =>
                  setRatios((r) => ({
                    ...r,
                    [screenIdx]: e.target.naturalWidth / e.target.naturalHeight,
                  }))
                }
                className="fade-up absolute inset-0 h-full w-full select-none object-cover contrast-125 saturate-125"
              />

              {started && (
                <>
                  {/* Spotlight */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute rounded-xl border-2 border-brand-purple transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)]"
                    style={{
                      left: `calc(${spot.x}% - 4px)`,
                      top: `calc(${spot.y}% - 4px)`,
                      width: `calc(${spot.w}% + 8px)`,
                      height: `calc(${spot.h}% + 8px)`,
                      boxShadow:
                        "0 0 0 4px rgba(124,58,237,0.2), 0 0 28px rgba(124,58,237,0.6), 0 0 0 9999px rgba(17,24,39,0.32)",
                    }}
                  >
                    <span className="absolute -inset-1.5 animate-pulse rounded-2xl border-2 border-brand-orange/70" />
                    <span className="absolute -left-1 -top-1 h-4 w-4 rounded-tl-xl border-l-4 border-t-4 border-brand-orange" />
                    <span className="absolute -right-1 -top-1 h-4 w-4 rounded-tr-xl border-r-4 border-t-4 border-brand-orange" />
                    <span className="absolute -bottom-1 -left-1 h-4 w-4 rounded-bl-xl border-b-4 border-l-4 border-brand-orange" />
                    <span className="absolute -bottom-1 -right-1 h-4 w-4 rounded-br-xl border-b-4 border-r-4 border-brand-orange" />
                  </div>

                  {/* Current pointer only */}
                  <span
                    className="pointer-events-none absolute z-20 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand-purple text-xs font-bold text-white shadow-lg ring-2 ring-white transition-all duration-500"
                    style={{
                      left: `max(14px, calc(${spot.x}% - 4px))`,
                      top: `max(14px, calc(${spot.y}% - 4px))`,
                    }}
                  >
                    {activeIdx + 1}
                  </span>
                </>
              )}

              {!started && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-900/20">
                  <button
                    onClick={() => setStarted(true)}
                    className="inline-flex items-center gap-2 rounded-full bg-brand-purple px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-brand-purple/40 transition hover:scale-105"
                  >
                    <Play className="h-4 w-4 fill-current" /> Start tour
                  </button>
                </div>
              )}
            </div>
          </div>
          <p className="mt-2 text-center text-xs text-gray-400 sm:hidden">
            Swipe to see the full screen
          </p>
        </div>

        {/* Details */}
        <div
          className={`relative min-w-0 transition-[width] duration-700 ease-in-out motion-reduce:transition-none ${
            started
              ? "mt-5 lg:mt-0 lg:w-1/3"
              : "h-0 overflow-hidden lg:h-auto lg:w-0"
          }`}
        >
          <div
            className={`flex h-full flex-col overflow-hidden rounded-3xl border border-brand-purple/10 bg-gradient-to-br from-brand-purple/5 via-white to-brand-orange/5 shadow-lg shadow-brand-purple/5 transition-[opacity,transform,visibility] duration-700 ease-[cubic-bezier(.34,1.56,.64,1)] motion-reduce:transition-none lg:absolute lg:inset-y-0 lg:left-5 lg:right-0 ${
              started
                ? "visible translate-y-0 opacity-100 delay-500"
                : "invisible translate-y-16 opacity-0"
            }`}
          >
            {/* progress */}
            <div className="h-1 w-full bg-gray-100">
              <div
                className="h-full bg-gradient-to-r from-brand-orange to-brand-purple transition-all duration-500"
                style={{ width: `${((activeIdx + 1) / spots.length) * 100}%` }}
              />
            </div>

            <div className="flex min-h-0 flex-1 flex-col p-4 sm:p-6">
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-brand-orange/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-orange">
                Step {activeIdx + 1} of {spots.length}
              </span>

              <div
                key={`${screenIdx}-${activeIdx}`}
                className="thin-scroll fade-up mt-4 min-h-0 flex-1 overflow-y-auto pr-2"
              >
                <h3 className="text-xl font-bold text-brand-gray">
                  {spot.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {spot.desc}
                </p>

                <p className="mb-2 mt-5 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Good to know
                </p>
                <ul className="space-y-2">
                  {tips.map((t) => (
                    <li
                      key={t}
                      className="flex gap-2 rounded-xl border border-brand-orange/15 bg-white/80 p-3 text-sm text-brand-gray"
                    >
                      <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-5">
                <button
                  onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
                  disabled={activeIdx === 0}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-brand-gray transition hover:border-brand-purple hover:text-brand-purple disabled:opacity-30"
                  aria-label="Previous"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <div className="flex gap-1.5">
                  {spots.map((s, i) => (
                    <button
                      key={s.title}
                      onClick={() => setActiveIdx(i)}
                      aria-label={s.title}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === activeIdx
                          ? "w-6 bg-brand-purple"
                          : "w-1.5 bg-gray-300 hover:bg-brand-orange"
                      }`}
                    />
                  ))}
                </div>
                <button
                  onClick={() =>
                    setActiveIdx((i) => Math.min(spots.length - 1, i + 1))
                  }
                  disabled={activeIdx === spots.length - 1}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-purple text-white shadow-md shadow-brand-purple/30 transition hover:opacity-90 disabled:opacity-30"
                  aria-label="Next"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
