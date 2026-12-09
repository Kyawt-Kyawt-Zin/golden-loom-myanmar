import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function StoreFooter() {
  return (
    <footer className="boutique-footer">
      <div className="boutique-footer-main">
        <div className="boutique-footer-brand"><Link to="/" className="boutique-footer-wordmark">Golden Loom Myanmar</Link><p>Myanmar roots.<br />A little warmth for your Dubai wardrobe.</p></div>
        <div><h2>Discover</h2><Link to="/shop">The collection</Link><Link to="/about">Our story &amp; preorders</Link><Link to="/contact">Contact us</Link></div>
        <div><h2>Your Golden Loom</h2><Link to="/account">Your account</Link><Link to="/account/orders">Track your orders</Link><Link to="/cart">Shopping bag</Link></div>
        <div><h2>Here to help</h2><p>Questions about a piece or your order?</p><Link to="/contact" className="boutique-footer-contact">Let’s talk <ArrowUpRight size={17} aria-hidden="true" /></Link><p className="boutique-footer-location">Myanmar-made. Dubai-based.</p></div>
      </div>
      <div className="boutique-footer-bottom"><span>© {new Date().getFullYear()} Golden Loom Myanmar</span><span>Colour. Comfort. Character.</span></div>
    </footer>
  );
}
