import { ArrowRight, PackageCheck, MapPin, Layers } from "lucide-react";
import { Link } from "react-router-dom";
import sweaterCollection from "../assets/sweater-collection.jpg";
import PopularProductsCarousel from "../components/PopularProductsCarousel.jsx";

export default function HomePage() {
  return (
    <main className="boutique-home">
      <section className="boutique-hero">
        <div className="boutique-hero-copy">
          <p className="boutique-eyebrow">MYANMAR ROOTS. DUBAI DAYS.</p>
          <h1>A little warmth.<br />A lot of <em>character.</em></h1>
          <p className="boutique-hero-description">Colourful knits and everyday favourites, made in Myanmar and chosen for your wardrobe in Dubai.</p>
          <div className="boutique-hero-actions">
            <Link to="/shop" className="boutique-button">Explore the collection <ArrowRight size={18} aria-hidden="true" /></Link>
            <Link to="/about" className="boutique-text-link">Our story <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <p className="boutique-hero-note">Ready in Dubai or available to preorder</p>
        </div>
        <div className="boutique-hero-image">
          <img src={sweaterCollection} alt="The Golden Loom Myanmar knitwear collection" fetchPriority="high" />
          <div className="boutique-image-caption"><span>THE GOLDEN LOOM EDIT</span><span>Knits with personality</span></div>
        </div>
      </section>
      <div className="boutique-service-strip" aria-label="Shopping with Golden Loom">
        <p><PackageCheck size={19} aria-hidden="true" /><span>Dubai delivery</span></p>
        <p><Layers size={19} aria-hidden="true" /><span>In stock &amp; preorder</span></p>
        <p><MapPin size={19} aria-hidden="true" /><span>Local pickup available</span></p>
      </div>
      <PopularProductsCarousel type="new" />
      <PopularProductsCarousel type="popular" />
      <section className="boutique-story">
        <div><p className="boutique-eyebrow">FROM MYANMAR, WITH CHARACTER</p><h2>Your next favourite<br />starts with a little colour.</h2></div>
        <div><p>Statement cardigans, easy layers and familiar comforts. Discover the pieces available in Dubai, or preorder a style from Myanmar.</p><Link to="/about" className="boutique-text-link">Get to know Golden Loom <ArrowRight size={17} aria-hidden="true" /></Link></div>
      </section>
      <section className="boutique-preorder">
        <div><p className="boutique-eyebrow">SOMETHING WORTH WAITING FOR</p><h2>Found your favourite?<br /><em>Make it yours.</em></h2><Link to="/shop" className="boutique-button">Find your next knit <ArrowRight size={18} aria-hidden="true" /></Link></div>
        <ol><li><span>01</span><div><h3>Choose your style</h3><p>Find your colour and size. Check availability and the estimated preorder lead time.</p></div></li><li><span>02</span><div><h3>Send your deposit receipt</h3><p>Follow the bank transfer instructions at checkout. We review your receipt before confirming.</p></div></li><li><span>03</span><div><h3>Follow your order</h3><p>Check progress in your account and arrange delivery or eligible pickup when your order is ready.</p></div></li></ol>
      </section>
    </main>
  );
}
