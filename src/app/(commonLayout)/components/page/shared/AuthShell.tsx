"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

type Props = {
  title: string;
  subtitle: string;
  image: string;
  quote: string;
  children: React.ReactNode;
};

export default function AuthShell({ title, subtitle, image, quote, children }: Props) {
  return (
    <section className="container-x py-10 lg:py-16">
      <div className="surface grid overflow-hidden lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="relative hidden min-h-[640px] overflow-hidden bg-gradient-to-br from-brand-400 to-brand-600 lg:block"
        >
          <Image src={image} alt="" fill sizes="50vw" className="object-cover opacity-90 mix-blend-luminosity" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-10 text-white">
            <Quote className="mb-4 text-brand-300" size={32} />
            <p className="font-display text-2xl font-semibold leading-snug">{quote}</p>
            <p className="mt-4 text-sm text-white/70">— The PsTips community</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-center p-7 sm:p-12 lg:p-14"
        >
          <div className="mx-auto w-full max-w-md">
            <h1 className="font-display text-4xl font-bold text-ink dark:text-white">{title}</h1>
            <p className="mt-2 text-muted-foreground">{subtitle}</p>
            <div className="mt-8">{children}</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
