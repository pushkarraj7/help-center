import { Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../assets/Asset 3.png";
import { features } from "../data/features";

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round", 
  strokeLinejoin: "round",
};

const socials = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/arazen.io/",
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <path d="M17.5 6.5h.01" />
      </svg>
    ),
    color: "#E4405F",
    bg: "linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)",
  },
  {
    name: "X",
    href: "https://x.com/Arazen_io",
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
        <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
      </svg>
    ),
    color: "#000000",
    bg: "#000000",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/Arazen.io",
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
    color: "#1877F2",
    bg: "#1877F2",
  },
  // {
  //   name: "YouTube",
  //   href: "https://youtube.com/",
  //   icon: (
  //     <svg viewBox="0 0 24 24" {...stroke}>
  //       <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
  //       <path d="m10 15 5-3-5-3z" />
  //     </svg>
  //   ),
  //   color: "#FF0000",
  //   bg: "#FF0000",
  // },
  // {
  //   name: "Threads",
  //   href: "https://threads.net/",
  //   icon: (
  //     <svg viewBox="0 0 24 24" {...stroke}>
  //       <circle cx="12" cy="12" r="4" />
  //       <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" />
  //     </svg>
  //   ),
  //   color: "#000000",
  //   bg: "#000000",
  // },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/arazen-io/",
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
    color: "#0A66C2",
    bg: "#0A66C2",
  },
];

const legalLinks = [
  { label: "Privacy Policy", href: "https://arazen.io/privacy-policy.html" },
  {
    label: "Terms & Conditions",
    href: "https://arazen.io/terms-conditions.html",
  },
  { label: "Compliance", href: "https://arazen.io/compliance.html" },
];

const linkClass =
  "group relative text-sm text-gray-500 transition-colors duration-300 hover:text-brand-purple";

const Underline = () => (
  <span
    aria-hidden="true"
    className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-brand-orange to-brand-purple transition-transform duration-300 group-hover:scale-x-100"
  />
);

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-gray-100 bg-gradient-to-b from-white to-[#fff7ef]">
      {/* top accent line */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-orange/60 to-transparent"
      />
      {/* glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 bottom-0 h-48 w-48 rounded-full bg-brand-orange/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-0 h-48 w-48 rounded-full bg-brand-purple/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 py-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between md:gap-12">
          {/* Brand */}
          <div className="md:max-w-lg">
            <Link to="/" className="inline-block">
              <img src={logo} alt="Arazen" className="h-8 w-auto" />
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-gray-500">
              Your complete resource for getting the most out of Arazen. Clear
              guides, step-by-step walkthroughs and expert support to help your
              team move faster and work with confidence.
            </p>

            <ul className="mt-4 max-w-xs space-y-3">
              <li>
                <a
                  href="mailto:hello@arazen.io"
                  className="group flex items-center gap-3 text-sm text-gray-500 transition-colors duration-300 hover:text-brand-purple"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-orange/10 text-brand-orange transition-colors duration-300 group-hover:bg-brand-purple/10 group-hover:text-brand-purple">
                    <Mail className="h-4 w-4" />
                  </span>
                  hello@arazen.io
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm leading-relaxed text-gray-500">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-orange/10 text-brand-orange">
                  <MapPin className="h-4 w-4" />
                </span>
                <span className="pt-1">
                  2 Venture Drive, #11-30 Vision Exchange, Singapore 608526
                </span>
              </li>
            </ul>
          </div>

          {/* Explore (centre) + Help (right) */}
          <div className="flex flex-col gap-8 sm:flex-row sm:gap-12 md:contents">
            {/* Features */}
            <nav aria-label="Features">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-brand-gray">
                Explore
              </h4>
              <ul className="mt-3 grid grid-flow-col grid-rows-5 gap-x-12 gap-y-2.5">
                {features.map((f) => (
                  <li key={f.slug}>
                    <Link to={`/${f.slug}`} className={linkClass}>
                      {f.title}
                      <Underline />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Help */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-brand-gray">
                Help
              </h4>
              <ul className="mt-3 space-y-2.5">
                <li>
                  <Link to="/" className={linkClass}>
                    Help Center Home
                    <Underline />
                  </Link>
                </li>
                <li>
                  <a href="mailto:support@arazen.io" className={linkClass}>
                    Contact Support
                    <Underline />
                  </a>
                </li>
                {legalLinks.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      {l.label}
                      <Underline />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar: copyright + socials */}
        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-gray-200/70 pt-4 sm:flex-row">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Arazen. All rights reserved.
          </p>

          <ul className="flex items-center gap-2">
            {socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  title={s.name}
                  style={{ "--c": s.color, "--bg": s.bg }}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 bg-white text-[color:var(--c)] transition-all duration-300 hover:-translate-y-0.5 hover:border-transparent hover:text-white hover:shadow-md hover:[background:var(--bg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple/40"
                >
                  <span className="h-4 w-4">{s.icon}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}