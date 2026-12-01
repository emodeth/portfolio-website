import LocalTime from "@/components/LocalTime";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/lib/data";
import { cn } from "@/lib/utils";

const Dot = () => <span aria-hidden="true">·</span>;

const Footer = ({ className }: { className?: string }) => {
  return (
    <footer
      className={cn(
        "flex items-center gap-x-3 whitespace-nowrap text-[13px] leading-[1.6] text-muted-foreground",
        className
      )}
    >
      <span>© 2026</span>
      <Dot />
      {/* The clock is the one item small screens drop to stay on one line. */}
      <span className="hidden items-center gap-x-3 sm:flex">
        <LocalTime />
        <Dot />
      </span>
      <a
        href={profile.resume}
        target="_blank"
        rel="noreferrer"
        className="rounded-sm outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
      >
        Resume
      </a>
      <Dot />
      <ThemeToggle />
    </footer>
  );
};

export default Footer;
