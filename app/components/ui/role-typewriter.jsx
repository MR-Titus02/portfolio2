"use client";

import { useEffect, useState } from "react";

export default function RoleTypewriter({ items = [] }) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!items.length) return;
    const current = items[index];

    if (!deleting && subIndex === current.length) {
      const pause = setTimeout(() => setDeleting(true), 2000);
      return () => clearTimeout(pause);
    }

    if (deleting && subIndex === 0) {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % items.length);
      return;
    }

    const timeout = setTimeout(
      () => setSubIndex((prev) => prev + (deleting ? -1 : 1)),
      deleting ? 28 : 55
    );
    return () => clearTimeout(timeout);
  }, [subIndex, index, deleting, items]);

  if (!items.length) return null;

  return (
    <span className="inline-flex items-center whitespace-nowrap font-mono text-[11px] text-emerald-300 sm:text-xs">
      <span>{items[index].substring(0, subIndex)}</span>
      <span className="ml-0.5 inline-block h-3.5 w-[2px] flex-shrink-0 animate-pulse bg-cyan-400" />
    </span>
  );
}
