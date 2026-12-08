"use client";

import { LayoutDashboard, LogOut, Menu, PawPrint, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { useUser } from "@/context/uAuthContext";
import { logout } from "@/Services/AuthServices";
import { ThemeSwitcher } from "./ThemeSwitcher";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/newsfeed", label: "News Feed" },
  { href: "/groups", label: "Groups" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const routeMap: Record<string, string> = {
  user: "/dashboard",
  admin: "/admin-dashboard",
};

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-2">
      <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-500 text-white shadow-glow transition-transform group-hover:-rotate-12">
        <PawPrint size={20} />
      </span>
      <span
        className={`font-display text-2xl font-bold tracking-tight ${
          light ? "text-white" : "text-ink dark:text-white"
        }`}
      >
        Ps<span className="text-brand-500">Tips</span>
      </span>
    </Link>
  );
}

export default function NavBar() {
  const pathname = usePathname();
  const { user, setIsLoading: userLoading, setUser } = useUser();
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const logOutUser = () => {
    logout();
    setUser(null);
    userLoading(false);
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  const dashboardHref = user ? routeMap[user.role] : undefined;

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-border bg-background/80 shadow-sm backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <nav className="container-x flex h-[72px] items-center justify-between">
          <Logo />

          <ul className="hidden items-center gap-1 rounded-full border border-border bg-card/70 p-1.5 shadow-sm backdrop-blur lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`block rounded-full px-4 py-2 text-sm font-bold transition-colors ${
                    isActive(link.href)
                      ? "bg-ink text-white dark:bg-white dark:text-ink"
                      : "text-ink/70 hover:bg-muted hover:text-ink dark:text-white/70 dark:hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            <ThemeSwitcher />
            {user ? (
              <>
                {dashboardHref && (
                  <Link href={dashboardHref} className="btn-ghost !px-4 !py-2.5 text-sm">
                    <LayoutDashboard size={16} /> Dashboard
                  </Link>
                )}
                <button onClick={logOutUser} className="btn-brand !px-5 !py-2.5 text-sm">
                  <LogOut size={16} /> Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-3 text-sm font-bold text-ink/80 hover:text-brand-600 dark:text-white/80"
                >
                  Log in
                </Link>
                <Link href="/register" className="btn-brand !px-5 !py-2.5 text-sm">
                  Join free
                </Link>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeSwitcher />
            <button
              aria-label="Open menu"
              onClick={() => setMobileMenuOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-full bg-ink text-white dark:bg-white dark:text-ink"
            >
              <Menu size={20} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-50 bg-ink/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          isMobileMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setMobileMenuOpen(false)}
      />
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-[82%] max-w-sm flex-col bg-ink p-6 text-white shadow-2xl transition-transform duration-500 ease-out lg:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <Logo light />
          <button
            aria-label="Close menu"
            onClick={() => setMobileMenuOpen(false)}
            className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-white/20"
          >
            <X size={20} />
          </button>
        </div>

        <ul className="mt-10 flex flex-col gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`block rounded-2xl px-4 py-3 font-display text-xl font-semibold transition-colors ${
                  isActive(link.href) ? "bg-brand-500 text-white" : "text-white/80 hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
          {dashboardHref && (
            <li>
              <Link
                href={dashboardHref}
                className="block rounded-2xl px-4 py-3 font-display text-xl font-semibold text-white/80 hover:bg-white/10"
              >
                Dashboard
              </Link>
            </li>
          )}
        </ul>

        <div className="mt-auto flex flex-col gap-3">
          {user ? (
            <button onClick={logOutUser} className="btn-brand w-full">
              <LogOut size={18} /> Logout
            </button>
          ) : (
            <>
              <Link href="/register" className="btn-brand w-full">
                Join free
              </Link>
              <Link
                href="/login"
                className="inline-flex w-full items-center justify-center rounded-full border border-white/20 px-6 py-3 font-bold"
              >
                Log in
              </Link>
            </>
          )}
        </div>
      </aside>
    </>
  );
}
