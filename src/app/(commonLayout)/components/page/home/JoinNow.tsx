"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { toast } from "sonner";

const recentJoins = ["A", "B", "C", "D", "E"];
const avatarTints = ["bg-brand-400", "bg-emerald-400", "bg-sky-400", "bg-amber-400", "bg-pink-400"];

const JoinNow = () => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast.success("Subscribed successfully!");
    e.currentTarget.reset();
  };

  return (
    <section className="container-x py-20 lg:py-28">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-[2.5rem] bg-ink px-6 py-14 text-white sm:px-12 lg:px-16 lg:py-20"
      >
        <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-brand-500/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />

        <div className="relative grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {recentJoins.map((initial, i) => (
                  <span
                    key={initial}
                    className={`grid h-10 w-10 place-items-center rounded-full border-2 border-ink text-sm font-bold text-ink ${avatarTints[i]}`}
                  >
                    {initial}
                  </span>
                ))}
              </div>
              <p className="text-sm font-semibold text-white/70">+10,000 pet lovers</p>
            </div>
            <h2 className="font-display text-4xl font-bold leading-tight md:text-5xl">
              Welcome to our <span className="text-brand-400">community.</span>
            </h2>
            <p className="max-w-md text-lg text-white/70">
              Share your pet stories, learn from experienced owners, and connect with people who love animals as much
              as you do.
            </p>
            <Link href="/register" className="btn-brand">
              Create your free account <ArrowRight size={18} />
            </Link>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur sm:p-9">
            <span className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-brand-500">
              <Mail size={22} />
            </span>
            <h3 className="font-display text-2xl font-semibold">Stay updated</h3>
            <p className="mt-2 text-white/65">Get the best tips and stories of the week. No spam, ever.</p>
            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="Enter your email"
                required
                className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/10 px-5 py-3 text-white placeholder:text-white/40 focus:border-brand-400 focus:outline-none"
              />
              <button type="submit" className="btn-brand shrink-0">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default JoinNow;
