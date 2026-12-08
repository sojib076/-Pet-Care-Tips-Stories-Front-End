import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, PawPrint, Sparkles, Star } from "lucide-react";

const stats = [
  { value: "10k+", label: "Pet lovers" },
  { value: "25k+", label: "Stories shared" },
  { value: "4.9", label: "Community rating" },
];

export default function HeroSection() {
  return (
    <section className="paw-bg relative -mt-[72px] overflow-hidden pt-[72px]">
      <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-brand-200/60 blur-3xl dark:bg-brand-500/15" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-mint/80 blur-3xl dark:bg-emerald-500/10" />

      <div className="container-x relative grid items-center gap-14 py-16 lg:grid-cols-[1.05fr_1fr] lg:py-24">
        <div className="space-y-8">
          <span className="eyebrow">
            <Sparkles size={14} /> The friendliest pet community
          </span>

          <h1 className="font-display text-5xl font-bold leading-[1.02] text-ink dark:text-white sm:text-6xl lg:text-7xl">
            Every pet has a{" "}
            <span className="relative inline-block text-brand-500">
              story
              <svg
                className="absolute -bottom-2 left-0 w-full text-brand-300"
                viewBox="0 0 200 12"
                fill="none"
                aria-hidden
              >
                <path d="M2 9C50 3 150 3 198 9" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
              </svg>
            </span>{" "}
            worth sharing.
          </h1>

          <p className="section-lead max-w-xl">
            Join a vibrant community of pet parents. Swap care tips, share adorable moments, unlock premium guides,
            and make furry friends along the way.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link href="/register" className="btn-brand text-base">
              Join now — it&rsquo;s free <ArrowRight size={18} />
            </Link>
            <Link href="/newsfeed" className="btn-ghost text-base">
              Explore stories
            </Link>
          </div>

          <dl className="flex flex-wrap gap-x-10 gap-y-4 border-t border-border pt-8">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-3xl font-bold text-ink dark:text-white">{s.value}</dd>
                <dd className="text-sm font-semibold text-muted-foreground">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto h-[440px] w-full max-w-[520px] sm:h-[520px]">
          <div className="absolute right-0 top-0 h-[78%] w-[72%] overflow-hidden rounded-[2.5rem] bg-brand-200 shadow-soft">
            <Image
              src="https://i.ibb.co.com/j3xPSzM/dog.webp"
              alt="Happy dog"
              fill
              sizes="(min-width: 1024px) 380px, 70vw"
              className="object-cover"
              priority
            />
          </div>
          <div className="absolute bottom-0 left-0 h-[52%] w-[52%] overflow-hidden rounded-[2rem] border-[6px] border-background bg-mint shadow-soft">
            <Image
              src="https://i.ibb.co.com/VQ8J8LW/cat.webp"
              alt="Curious cat"
              fill
              sizes="(min-width: 1024px) 270px, 50vw"
              className="object-cover"
            />
          </div>

          <div className="absolute left-2 top-10 flex animate-float items-center gap-3 rounded-2xl bg-card px-4 py-3 shadow-soft">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-100 text-brand-600 dark:bg-brand-500/20">
              <Heart size={18} className="fill-current" />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-bold">2.4k likes</p>
              <p className="text-xs text-muted-foreground">on today&rsquo;s top story</p>
            </div>
          </div>

          <div
            className="absolute bottom-10 right-0 flex animate-float items-center gap-2 rounded-2xl bg-ink px-4 py-3 text-white shadow-soft dark:bg-white dark:text-ink"
            style={{ animationDelay: "1.5s" }}
          >
            <Star size={16} className="fill-brand-400 text-brand-400" />
            <span className="text-sm font-bold">Premium tips</span>
          </div>

          <PawPrint className="absolute -bottom-2 right-1/3 text-brand-300/70" size={40} />
        </div>
      </div>
    </section>
  );
}
