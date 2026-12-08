"use client";

import { motion } from "framer-motion";
import { Crown, LogIn, PenSquare, UserPlus } from "lucide-react";

const stepsData = [
  {
    icon: UserPlus,
    title: "Create your profile",
    description: "Sign up in seconds and introduce yourself and your furry family.",
  },
  {
    icon: LogIn,
    title: "Open your dashboard",
    description: "Log in to manage your posts, followers, groups and more.",
  },
  {
    icon: PenSquare,
    title: "Share tips & stories",
    description: "Post care advice and heartwarming moments with the community.",
  },
  {
    icon: Crown,
    title: "Earn with premium",
    description: "Offer premium content to your audience and get rewarded.",
  },
];

const TutorSteps = () => {
  return (
    <section className="bg-muted/60 py-20 dark:bg-card/40 lg:py-28">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">How it works</span>
          <h2 className="section-title mt-4">From sign-up to superstar in four steps</h2>
          <p className="section-lead mt-4">Getting started takes less time than a game of fetch.</p>
        </div>

        <ol className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-[12%] right-[12%] top-12 hidden h-0.5 border-t-2 border-dashed border-brand-200 dark:border-brand-500/30 lg:block" />
          {stepsData.map(({ icon: Icon, title, description }, index) => (
            <motion.li
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="surface group relative p-7 transition-transform hover:-translate-y-1.5"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-500 text-white shadow-glow transition-transform group-hover:-rotate-6">
                  <Icon size={22} />
                </span>
                <span className="font-display text-5xl font-bold text-muted">0{index + 1}</span>
              </div>
              <h3 className="font-display text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-muted-foreground">{description}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default TutorSteps;
