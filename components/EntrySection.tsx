import type { Entry } from "@/lib/data";
import EntryRow from "./EntryRow";

const EntrySection = ({
  label,
  entries,
}: {
  label: string;
  entries: Entry[];
}) => {
  return (
    <section>
      <h2 className="mb-3 text-muted-foreground">{label}</h2>
      {/* Rows bleed 8px past the column so their hover fill has padding. */}
      <ul className="-mx-2">
        {entries.map((entry) => (
          <li key={entry.title}>
            <EntryRow entry={entry} />
          </li>
        ))}
      </ul>
    </section>
  );
};

export default EntrySection;
