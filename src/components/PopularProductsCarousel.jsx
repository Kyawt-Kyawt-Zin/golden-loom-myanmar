import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { getPopularProducts, getNewProducts, getCatalogImageUrl } from "../services/api.js";
import LoadableImage from "./LoadableImage.jsx";
import LoadingState from "./LoadingState.jsx";

export default function PopularProductsCarousel({ type = "popular" }) {
  const isNew = type === "new";
  const title = isNew ? "Fresh finds, familiar comfort." : "The pieces you love.";
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const data = isNew ? await getNewProducts() : await getPopularProducts();
        if (active) { setProducts(isNew ? data.items : data); setError(false); }
      } catch { if (active) setError(true); }
      finally { if (active) setLoading(false); }
    };
    load();
    return () => { active = false; };
  }, [isNew, retry]);

  if (!loading && !error && products.length === 0) return null;
  return (
    <section className="boutique-featured" aria-label={isNew ? "New arrivals" : "Most popular products"}>
      <div className="boutique-section-heading"><div><p className="boutique-eyebrow">{isNew ? "NEW ARRIVALS" : "MOST POPULAR"}</p><h2>{title}</h2></div><Link to="/shop" className="boutique-text-link">Shop the collection <ArrowRight size={17} aria-hidden="true" /></Link></div>
      {loading ? <LoadingState label={isNew ? "Loading new arrivals" : "Loading popular products"} /> : error ? (
        <div className="boutique-load-error" role="alert">We couldn’t load these pieces. <button type="button" onClick={() => { setLoading(true); setRetry(v => v + 1); }}>Try again</button></div>
      ) : (
        <div className="boutique-product-grid">
          {products.slice(0, 4).map(product => (
            <article className="boutique-product" key={product.id}>
              <div className="boutique-product-image">
                {isNew && <span className="boutique-product-badge">Just arrived</span>}
                {product.primary_image_path ? <LoadableImage src={getCatalogImageUrl(product.primary_image_path)} alt={product.name} className="h-full w-full" imageClassName="object-cover" loading="lazy" /> : <div className="boutique-image-empty">Image coming soon</div>}
                <Link to={`/shop/${product.slug}`} className="boutique-product-image-link" aria-label={`Explore ${product.name}`}><ArrowUpRight size={22} aria-hidden="true" /></Link>
              </div>
              <p className="boutique-product-category">{product.category_name}</p>
              <h3><Link to={`/shop/${product.slug}`}>{product.name}</Link></h3>
              <p className="boutique-product-price">{product.starting_price == null ? "Currently unavailable" : `From AED ${Number(product.starting_price).toFixed(2)}`}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
