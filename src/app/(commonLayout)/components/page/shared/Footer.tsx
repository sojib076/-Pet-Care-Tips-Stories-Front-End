"use client";

import Link from "next/link";
import { Facebook, Heart, Instagram, Send, Twitter, Youtube } from "lucide-react";
import { toast } from "sonner";
import { Logo } from "./Navbar";

const columns = [
  {
    title: "Explore",
    links: [
      { href: "/", label: "Home" },
      { href: "/newsfeed", label: "News Feed" },
      { href: "/groups", label: "Groups" },
      { href: "/about", label: "About Us" },
    ],
  },
  {
    title: "Support",
    links: [
      { href: "/about#faq", label: "FAQs" },
      { href: "/contact", label: "Contact Us" },
      { href: "/login", label: "Log in" },
      { href: "/register", label: "Create account" },
    ],
  },
];

const socials = [
  { icon: Facebook, label: "Facebook" },
  { icon: Twitter, label: "Twitter" },
  { icon: Instagram, label: "Instagram" },
  { icon: Youtube, label: "YouTube" },
];

export default function Footer() {
  const onSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast.success("Thanks for subscribing! 🐾");
    e.currentTarget.reset();
  };

  return (
    <footer className="relative mt-10 overflow-hidden bg-ink text-white">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="container-x relative py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
          <div className="space-y-5">
            <Logo light />
            <p className="max-w-xs text-white/65">
              Connect, share, and celebrate your pets with fellow animal lovers around the world.
            </p>
            <div className="flex gap-2">
              {socials.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition-colors hover:bg-brand-500"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 font-display text-lg font-semibold">{col.title}</h4>
              <ul className="space-y-2.5 text-white/65">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="transition-colors hover:text-brand-300">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="mb-4 font-display text-lg font-semibold">Stay in the loop</h4>
            <p className="mb-4 text-white/65">Weekly pet care tips and community stories, straight to your inbox.</p>
            <form onSubmit={onSubscribe} className="flex rounded-full bg-white/10 p-1.5 focus-within:ring-2 focus-within:ring-brand-400">
              <input
                type="email"
                required
                placeholder="you@example.com"
                className="min-w-0 flex-1 bg-transparent px-4 text-sm text-white placeholder:text-white/40 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-500 transition-colors hover:bg-brand-600"
              >
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm text-white/50 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} PsTips. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Made with <Heart size={14} className="fill-brand-500 text-brand-500" /> for pets everywhere
          </p>
        </div>
      </div>
    </footer>
  );
}
