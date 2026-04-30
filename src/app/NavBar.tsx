"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/achievements", label: "Achievements" },
  { href: "/contact", label: "Contact" },
];

export default function NavBar() {
  const pathname = usePathname();

  return (
    <nav className="nav-pill flex max-w-full items-center gap-1 overflow-x-auto rounded-full p-1 text-xs shadow-sm sm:text-sm">
      {links.map((link) => {
        const isActive = pathname === link.href;

        return (
          <Link
            key={link.href}
            aria-current={isActive ? "page" : undefined}
            className={`focus-ring nav-link px-3 py-2 sm:px-4 ${
              isActive ? "nav-link-active" : ""
            }`}
            href={link.href}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
