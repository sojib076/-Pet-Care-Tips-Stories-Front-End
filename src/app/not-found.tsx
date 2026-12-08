import Link from "next/link";
import { PawPrint } from "lucide-react";

const NotFoundPage = () => {
  return (
    <div className="paw-bg flex min-h-screen items-center justify-center bg-background px-6">
      <div className="text-center">
        <span className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-3xl bg-brand-500 text-white shadow-glow">
          <PawPrint size={30} />
        </span>
        <h1 className="font-display text-8xl font-bold text-ink dark:text-white">
          4<span className="text-brand-500">0</span>4
        </h1>
        <p className="mt-4 font-display text-2xl font-semibold">This trail went cold.</p>
        <p className="mt-2 text-muted-foreground">
          The page you&rsquo;re sniffing for doesn&rsquo;t exist or has wandered off.
        </p>
        <Link href="/" className="btn-brand mt-8">
          Back to home
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
