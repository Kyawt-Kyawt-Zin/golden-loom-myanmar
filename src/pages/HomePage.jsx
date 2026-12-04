import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import sweaterCollection from "../assets/sweater-collection.jpg";
import PopularProductsCarousel from "../components/PopularProductsCarousel.jsx";

export default function HomePage() {
  return (
    <main>
      <section className="border-b border-[var(--border)]">
        <div className="mx-auto grid max-w-7xl gap-7 px-4 py-6 sm:px-6 sm:py-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-14 lg:px-8 lg:py-14">
          <div className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface-muted)] shadow-sm lg:order-2">
            <img
              src={sweaterCollection}
              alt="A collection of colourful Golden Loom Myanmar sweaters"
              className="aspect-[4/3] w-full object-cover object-top lg:aspect-square"
              fetchPriority="high"
            />
          </div>
          <div className="flex flex-col justify-center lg:order-1">
            <p className="mb-3 text-xs font-bold tracking-[0.15em] text-[var(--accent)] sm:text-sm">
              MADE IN MYANMAR · DELIVERED IN DUBAI
            </p>
            <h1 className="max-w-xl text-3xl font-bold leading-tight text-[var(--brand)] sm:text-5xl">
              Find your next favourite sweater.
            </h1>
            <p className="mt-4 max-w-lg leading-7 text-[var(--text-muted)]">
              Explore our collection, ready in Dubai or available to preorder.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-flex w-fit items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3 font-semibold text-[var(--on-brand)]"
            >
              Shop sweaters <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
      <PopularProductsCarousel type="new" />
      <PopularProductsCarousel type="popular" />
    </main>
  );
}
