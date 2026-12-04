import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination, Navigation, Autoplay } from "swiper/modules";
import { getPopularProducts, getNewProducts, getCatalogImageUrl } from "../services/api.js";
import LoadableImage from "./LoadableImage.jsx";
import LoadingState from "./LoadingState.jsx";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "../PopularProductsCarousel.css";

export default function PopularProductsCarousel({ type = "popular" }) {
  const isNew = type === "new";
  const title = isNew ? "New arrivals" : "Most popular products";
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let active = true;
    const fetchProducts = async () => {
      try {
        const data = isNew ? await getNewProducts() : await getPopularProducts();
        if (active) {
          setProducts(isNew ? data.items : data);
          setError(false);
        }
      } catch {
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchProducts();
    return () => { active = false; };
  }, [isNew, retry]);

  if (!loading && !error && products.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8" aria-label={title}>
      <h2 className="mb-8 text-center text-3xl font-bold text-[var(--brand)]">{title}</h2>
      {loading ? <LoadingState label={`Loading ${title.toLowerCase()}`} /> : error ? (
        <div className="text-center text-[var(--text-muted)]" role="alert">
          Unable to load products.{" "}
          <button type="button" className="font-semibold underline" onClick={() => { setLoading(true); setRetry(value => value + 1); }}>Try again</button>
        </div>
      ) : (
        <Swiper
          className="popular-products-swiper"
          modules={[EffectCoverflow, Pagination, Navigation, Autoplay]}
          effect="coverflow"
          coverflowEffect={{ rotate: 25, stretch: -5, depth: 50, modifier: 1, slideShadows: false }}
          grabCursor
          centeredSlides
          slidesPerView={1.3}
          breakpoints={{ 640: { slidesPerView: 2 }, 768: { slidesPerView: 2.5 }, 1024: { slidesPerView: 3 } }}
          autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          speed={800}
          pagination={{ clickable: true }}
          navigation
          loop={products.length >= 4}
        >
          {products.map(product => (
            <SwiperSlide key={product.id}>
              <article className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
                <div className="relative aspect-[4/3] bg-[var(--surface-muted)]">
                  {isNew && <span className="absolute left-2 top-2 z-10 inline-flex items-center gap-1 rounded-full bg-black px-2 py-1 text-[10px] font-bold uppercase text-white"><Sparkles size={10} aria-hidden="true" /> New</span>}
                  {product.primary_image_path ? <LoadableImage src={getCatalogImageUrl(product.primary_image_path)} alt={product.name} className="h-full w-full" imageClassName="object-cover" loading="lazy" /> : <div className="flex h-full items-center justify-center text-sm text-[var(--text-muted)]">Image coming soon</div>}
                </div>
                <div className="p-4">
                  <p className="text-xs font-semibold text-[var(--accent)]">{product.category_name}</p>
                  <h3 className="mt-1 font-bold text-[var(--brand)]">{product.name}</h3>
                  <p className="mt-2 text-sm text-[var(--text-muted)]">{product.starting_price == null ? "Currently unavailable" : `From AED ${Number(product.starting_price).toFixed(2)}`}</p>
                  <Link className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-[var(--brand)]" to={`/shop/${product.slug}`}>View sweater <ArrowRight size={15} /></Link>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </section>
  );
}
