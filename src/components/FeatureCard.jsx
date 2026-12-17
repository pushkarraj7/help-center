import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { businessPulse } from "../data/businessPulse";
import { projectsTasks } from "../data/projectsTasks";
import { inbox } from "../data/inbox";
import { whatsapp } from "../data/whatsapp";
import { files } from "../data/files";
import { commandCenter } from "../data/commandCenter";
import { workspaces } from "../data/workspaces";
import { campaigns } from "../data/campaigns";
import { automations } from "../data/automations";
import { controlCenter } from "../data/controlCenter";

const guides = {
  "business-pulse": businessPulse,
  "projects-and-tasks": projectsTasks,
  inbox,
  whatsapp,
  files,
  "command-center": commandCenter,
  workspaces,
  campaigns,
  automations,
  "control-center": controlCenter,
};

// Same colours as the tiles in helpCards.js
const COLORS = {
  "business-pulse": "#0284c7",
  "projects-and-tasks": "#2c5697",
  inbox: "#e8793a",
  whatsapp: "#25D366",
  files: "#e3a02f",
  "command-center": "#7b35ed",
  workspaces: "#c2417d",
  campaigns: "#d6453d",
  automations: "#00a9a5",
  "control-center": "#5b6bd6",
};

export default function FeatureCard({ feature, index = 0 }) {
  const Icon = feature.icon;
  const color = COLORS[feature.slug] ?? "#8066D5";
  const articles =
    guides[feature.slug]?.sections.flatMap((s) => s.articles) ??
    feature.articles ??
    [];
  const count = articles.length;
  const extra = count - 3;

  return (
    <Link
      to={`/${feature.slug}`}
      style={{ "--c": color, animationDelay: `${index * 50}ms` }}
      className="product-link fade-up group block h-full rounded-[24px] outline-none focus-visible:ring-2 focus-visible:ring-brand-purple/50 focus-visible:ring-offset-2"
    >
      <div className="product-card relative flex h-full flex-col overflow-hidden rounded-[24px] p-4 sm:min-h-[220px] sm:p-5">
        {/* top row: icon + title + count */}
        <div className="flex items-center gap-3">
          <span
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-white transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
            style={{
              background: `linear-gradient(145deg, color-mix(in srgb, ${color} 70%, white), ${color})`,
              boxShadow: `0 10px 18px -6px ${color}99, inset 0 1px 0 rgba(255,255,255,0.35)`,
            }}
          >
            {Icon && <Icon className="h-5 w-5" />}
          </span>

          <div className="min-w-0 flex-1">
            <h3 className="truncate text-base font-bold tracking-tight text-brand-gray sm:text-lg">
              {feature.title}
            </h3>
            <p className="truncate text-xs text-gray-500">
              <span className="sm:hidden">
                {count} {count === 1 ? "guide" : "guides"}
              </span>
              <span className="hidden sm:inline">{feature.desc}</span>
            </p>
          </div>

          <ArrowRight className="h-5 w-5 shrink-0 text-gray-400 sm:hidden" />
          <span
            className="hidden shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold sm:inline-block"
            style={{
              color,
              background: `color-mix(in srgb, ${color} 12%, white)`,
            }}
          >
            {count} {count === 1 ? "guide" : "guides"}
          </span>
        </div>

        {/* top 3 guides */}
        {articles.length > 0 && (
          <ul className="mt-4 hidden space-y-2 sm:block">
            {articles.slice(0, 3).map((a, i) => (
              <li
                key={a.slug ?? a.title ?? i}
                className="flex items-start gap-2.5 text-sm text-gray-700"
              >
                <span
                  className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ background: color }}
                />
                <span className="line-clamp-2">{a.title}</span>
              </li>
            ))}
          </ul>
        )}

        {extra > 0 && (
          <p className="mt-2 hidden pl-4 text-xs font-medium text-gray-400 sm:block">
            +{extra} more {extra === 1 ? "guide" : "guides"}
          </p>
        )}

        {/* footer */}
        <div className="mt-auto hidden pt-4 sm:block">
          <span
            className="inline-flex items-center gap-2 text-sm font-semibold"
            style={{ color }}
          >
            Explore guides
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
          </span>
        </div>

        {/* bottom accent bar */}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
          style={{ background: color }}
        />
      </div>
    </Link>
  );
}