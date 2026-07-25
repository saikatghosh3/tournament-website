"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Moon, Sun, Menu, X } from "lucide-react";
import { useTheme } from "./theme-provider";
import { ScrollToTop } from "./scroll-to-top";

const navItems = [
  ["Home", "/"],
  ["Fixtures", "/fixtures"],
  ["Results", "/results"],
  ["Table", "/points-table"],
  ["Teams", "/teams"],
  ["Players", "/players"],
  ["Rankings", "/rankings"],
  ["Awards", "/awards"],
  ["Gallery", "/gallery"],
  ["History", "/history"],
  ["Contact", "/contact"]
];

export function AppShell({ children }) {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();

  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <header className="site-header">
        <Link href="/" className="brand" aria-label="Apex Football League home">
          <span className="brand-mark">AFL</span>
          <span>
            <strong>Apex Football League</strong>
            <small>Elite season command center</small>
          </span>
        </Link>
        <nav className="nav-scroll" aria-label="Primary navigation">
          {navItems.map(([label, href]) => (
            <Link key={href} href={href} className={pathname === href ? "active" : ""}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="icon-button"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            suppressHydrationWarning
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            className="hamburger"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <div className={`mobile-nav ${menuOpen ? "open" : ""}`}>
        <nav className="mobile-nav-inner">
          {navItems.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className={pathname === href ? "active" : ""}
            >
              {label}
            </Link>
          ))}
          <div className="mobile-nav-footer">
            <button
              className="icon-button"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              suppressHydrationWarning
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </nav>
      </div>

      <main>{children}</main>
      <footer className="site-footer">
        <span>Apex Football League</span>
        <span>Season intelligence, club stories and matchday operations.</span>
      </footer>
      <ScrollToTop />
    </>
  );
}
