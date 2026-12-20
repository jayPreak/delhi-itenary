import { ArrowLeft, Heart } from "lucide-react";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import SectionDivider from "@/components/SectionDivider";
import ShoppingGuide from "@/components/december/ShoppingGuide";
import RouteLink from "@/components/december/RouteLink";
import { SHOPPING_PLACES, SHOPPING_META } from "@/lib/december";

export const metadata = {
  title: "December Delhi itinerary | Jayesh ❤️ Ishita",
  description: "Shopping research for our December Delhi trip: markets, shops and reel-famous spots.",
};

export default function DecemberPage() {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-2 hover:text-rose-deep">
            <ArrowLeft size={16} /> July itinerary
          </Link>
          <span className="font-display hidden text-lg font-semibold text-ink sm:block">
            Jayesh <Heart className="mb-0.5 inline text-rose-deep" size={15} fill="currentColor" /> Ishita
          </span>
          <ThemeToggle />
        </div>
      </header>

      <main className="pb-16">
        <section className="relative overflow-hidden pt-12 pb-8 sm:pt-16">
          <div
            className="absolute inset-0 -z-[1]"
            style={{
              background:
                "radial-gradient(60% 50% at 50% 0%, var(--lavender) 0%, transparent 70%), radial-gradient(55% 45% at 85% 15%, var(--rose) 0%, transparent 70%), radial-gradient(50% 40% at 10% 10%, var(--sky) 0%, transparent 70%)",
              opacity: 0.22,
            }}
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-2xl px-6 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/80 px-3.5 py-1 text-xs font-medium text-ink-2 shadow-soft backdrop-blur">
              ❄️ Round two
            </span>
            <h1 className="font-display mt-5 text-4xl leading-tight font-semibold text-ink sm:text-5xl">
              December Delhi itinerary
            </h1>
            <p className="font-display mt-1 text-2xl italic text-rose-deep sm:text-3xl">Shopping research</p>
            <p className="mx-auto mt-4 max-w-md text-sm text-ink-2 sm:text-base">
              Markets, shops and reel-famous spots for a 20-year-old who loves to shop. Itinerary days coming soon.
            </p>
          </div>
        </section>

        <RouteLink />
        <SectionDivider emoji="✦ 🛍 ✦" />
        <ShoppingGuide places={SHOPPING_PLACES} meta={SHOPPING_META} />

        <footer className="mx-auto max-w-2xl px-6 pt-6 pb-4 text-center text-xs text-ink-2">
          Prices, hours and weekly off days change, so check before you go. Winter 2026 edition. 🌸
        </footer>
      </main>
    </>
  );
}
