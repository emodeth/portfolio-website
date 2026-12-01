"use client";

import { useSyncExternalStore } from "react";

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Istanbul",
  hour: "2-digit",
  minute: "2-digit",
});

// Re-render every 10s; the displayed minute changes at most that late.
const subscribe = (onChange: () => void) => {
  const id = window.setInterval(onChange, 10_000);
  return () => window.clearInterval(id);
};

const getSnapshot = () => formatter.format(new Date());

/** Current time in Istanbul. The time is client-only to avoid a mismatch. */
const LocalTime = () => {
  const time = useSyncExternalStore(subscribe, getSnapshot, () => null);

  if (!time) return <span>Istanbul</span>;

  return (
    <span>
      <time className="tabular-nums">{time}</time> in Istanbul
    </span>
  );
};

export default LocalTime;
