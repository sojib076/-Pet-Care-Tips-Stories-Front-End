"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Brain, HeartPulse, Smile } from "lucide-react";

const benefits = [
  {
    icon: Brain,
    title: "Less stress",
    text: "Time with pets lowers cortisol and eases anxiety.",
    tint: "bg-sky-soft text-sky-700 dark:bg-sky-500/15 dark:text-sky-300",
  },
  {
    icon: Smile,
    title: "Better mood",
    text: "Playtime boosts serotonin and dopamine naturally.",
    tint: "bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300",
  },
  {
    icon: HeartPulse,
    title: "Healthier hearts",
    text: "Daily walks keep both of you active and fit.",
    tint: "bg-mint text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
  },
];

const Happypets = () => {
  return (
    <section className="container-x py-20 lg:py-28">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="absolute inset-6 -z-10 rounded-[3rem] bg-gradient-to-br from-brand-100 to-mint dark:from-brand-500/10 dark:to-emerald-500/10" />
          <Image
            src="https://i.ibb.co.com/m4Nykmv/humancarrypet.png"
            alt="Person happily carrying their pet"
            width={600}
            height={600}
            className="mx-auto h-auto w-full max-w-lg object-contain"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-6"
        >
          <span className="eyebrow">Did you know?</span>
          <h2 className="section-title">
            Happy pets, <br className="hidden sm:block" />
            <span className="text-brand-500">happy humans.</span>
          </h2>
          <p className="section-lead">
            Pets don&rsquo;t just fill our homes &mdash; they make us healthier. Sharing what works for your companion
            helps thousands of other pet parents give their friends the best life possible.
          </p>

          <ul className="grid gap-4 sm:grid-cols-3">
            {benefits.map(({ icon: Icon, title, text, tint }) => (
              <li key={title} className="surface p-5">
                <span className={`mb-3 grid h-11 w-11 place-items-center rounded-2xl ${tint}`}>
                  <Icon size={20} />
                </span>
                <h3 className="font-display text-lg font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
};

export default Happypets;
