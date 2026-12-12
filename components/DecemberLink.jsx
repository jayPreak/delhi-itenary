import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function DecemberLink() {
  return (
    <div className="mx-auto max-w-2xl px-4 pb-6 sm:px-6">
      <Link
        href="/december"
        className="group flex items-center justify-between gap-3 rounded-3xl border border-line bg-surface px-5 py-4 shadow-soft transition-shadow hover:shadow-lift"
      >
        <span className="font-display text-base font-semibold text-ink sm:text-lg">
          ❄️ Click here for the December Delhi itinerary
        </span>
        <ArrowRight size={18} className="shrink-0 text-rose-deep transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  );
}
