import { ArrowUpRight } from "lucide-react";
import type { Entry } from "@/lib/data";

const EntryRow = ({ entry }: { entry: Entry }) => {
  return (
    <a
      href={entry.href}
      target="_blank"
      rel="noreferrer"
      className="group flex items-start gap-3 rounded-[8px] px-2 py-1 outline-none focus-visible:ring-2 focus-visible:ring-ring/50 md:items-center md:justify-between md:hover:bg-muted"
    >
      <span className="flex min-w-0 items-start gap-2 md:items-center">
        {/* Same tile as the inline links in the intro, scaled up to 18px. */}
        <span
          className="inline-link-mark mt-[3px] mr-0 size-[18px] shrink-0 rounded-[4.5px] md:mt-0"
          aria-hidden="true"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={entry.icon} alt="" width={18} height={18} />
        </span>
        {/* Wraps on small screens; stays on one truncated line from md up. */}
        <span className="min-w-0 md:truncate">
          <span className="text-foreground">{entry.title}</span>
          <span className="text-muted-foreground">
            <span aria-hidden="true"> - </span>
            {entry.subtitle}
          </span>
        </span>
      </span>

      {/* Dates and the link label need the room; small screens skip them. */}
      <span className="hidden shrink-0 items-center tabular-nums text-muted-foreground md:flex">
        {entry.meta && (
          <span className="group-hover:hidden group-focus-visible:hidden">
            {entry.meta}
          </span>
        )}
        <span className="hidden items-center group-hover:flex group-focus-visible:flex">
          {entry.linkLabel}
          <ArrowUpRight
            className="size-4"
            strokeWidth={1.25}
            aria-hidden="true"
          />
        </span>
      </span>
    </a>
  );
};

export default EntryRow;
