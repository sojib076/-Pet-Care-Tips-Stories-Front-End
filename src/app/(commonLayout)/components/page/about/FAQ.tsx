"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "What is the purpose of this website?",
    answer:
      "PsTips is a community for sharing animal care tips and stories, so every pet parent can learn from others' experience.",
  },
  {
    question: "How do I get in touch with the website owner?",
    answer: "You can get in touch with the website owner by visiting the contact page.",
  },
  {
    question: "How can I contribute to the website?",
    answer:
      "Create a free account, then share your own animal tips and stories from your dashboard. You can even publish premium content.",
  },
];

const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="container-x grid items-start gap-12 py-20 lg:grid-cols-[1fr_1.2fr] lg:py-28">
      <div className="space-y-5 lg:sticky lg:top-28">
        <span className="eyebrow">Why this website?</span>
        <h2 className="section-title">Have questions? We&rsquo;ve got answers.</h2>
        <p className="section-lead">
          Your stories and tips matter. Most new pet owners aren&rsquo;t aware of everything their companions need
          &mdash; what you share helps them understand different animals, their care and their needs.
        </p>
        <Link href="/contact" className="btn-ghost">
          Still curious? Contact us
        </Link>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, index) => {
          const open = openIndex === index;
          return (
            <div
              key={faq.question}
              className={`surface overflow-hidden transition-colors ${open ? "ring-2 ring-brand-300 dark:ring-brand-500/40" : ""}`}
            >
              <button
                className="flex w-full items-center justify-between gap-4 p-6 text-left font-display text-lg font-semibold"
                onClick={() => setOpenIndex(open ? null : index)}
                aria-expanded={open}
              >
                {faq.question}
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-all ${
                    open ? "rotate-45 bg-brand-500 text-white" : "bg-muted text-ink dark:text-white"
                  }`}
                >
                  <Plus size={18} />
                </span>
              </button>
              <div
                className={`grid transition-all duration-300 ease-out ${
                  open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-6 text-muted-foreground">{faq.answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default FAQSection;
