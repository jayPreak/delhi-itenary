import { ArrowLeft, Heart } from "lucide-react";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import RouteExplorer from "@/components/december/RouteExplorer";
import SavedPlaces from "@/components/december/SavedPlaces";
import { ROUTE_DAYS, ROUTE_HOME, ROUTE_NOTES, ROUTE_PLACE_COUNT } from "@/lib/decemberRoute";
import { SAVED_AREAS, SAVED_PLACES, SAVED_TAGS } from "@/lib/decemberSaved";

export const metadata = {
  title: "December plan, day by day",
  description: "Christmas Eve to New Year in Delhi and Gurugram: markets and India Biennale venues, day by day, on one map.",
};

export default function DecemberMapPage() {
  return (
    <>
      <header className="sticky top-0 z-40 h-[60px] border-b border-line bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link
            href="/december"
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-ink-2 hover:text-rose-deep"
          >
            <ArrowLeft size={16} /> December
          </Link>
          <span className="font-display truncate text-lg font-semibold text-ink">
            Route map <Heart className="mb-0.5 inline text-rose-deep" size={15} fill="currentColor" />
          </span>
          <ThemeToggle />
        </div>
      </header>

      <main className="pb-16">
        <section className="mx-auto max-w-6xl px-4 pt-6 pb-2 sm:px-6">
          <h1 className="font-display text-3xl leading-tight font-semibold text-ink sm:text-4xl">
            Our December, day by day
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-ink-2 sm:text-base">
            Christmas Eve to New Year: every market on our list and the India Biennale&apos;26 venues we ranked highest, grouped so each day runs one way across the city.
          </p>
        </section>
        <RouteExplorer days={ROUTE_DAYS} home={ROUTE_HOME} notes={ROUTE_NOTES} placeCount={ROUTE_PLACE_COUNT} />
        <SavedPlaces places={SAVED_PLACES} tags={SAVED_TAGS} areas={SAVED_AREAS} />
      </main>
    </>
  );
}
