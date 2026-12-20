"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV } from "../data";

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="no-scrollbar -mr-2 flex min-w-0 items-center gap-0.5 overflow-x-auto md:gap-1">
      {NAV.map((item) => {
        const active =
          item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={[
              "whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] transition-colors",
              active ? "bg-ink text-white" : "text-ink/65 hover:bg-ink/[0.05] hover:text-ink",
            ].join(" ")}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
