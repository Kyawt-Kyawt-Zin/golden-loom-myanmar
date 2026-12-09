import {ArrowRight, MessageCircle, PackageCheck, ReceiptText, MapPin} from 'lucide-react';
import {Link} from 'react-router-dom';
import collection from '../assets/sweater-collection.jpg';
import '../our-story.css';

export default function OurStoryPage() {
  return <main className="our-story">
    <section className="our-story-hero" aria-labelledby="our-story-title">
      <div className="our-story-intro">
        <p className="boutique-eyebrow">OUR STORY · MYANMAR ROOTS. DUBAI DAYS.</p>
        <h1 id="our-story-title">A little warmth.<br/>A familiar <em>connection.</em></h1>
        <p className="our-story-lead">Myanmar-made sweaters, chosen for the everyday moments that make a wardrobe your own.</p>
        <p>Golden Loom Myanmar brings colourful cardigans, cosy textures and easy layers to life in Dubai. Pieces with personality, for days when you want a little comfort and a little character.</p>
        <Link className="boutique-text-link" to="/shop">Find your favourite <ArrowRight size={17} aria-hidden="true"/></Link>
      </div>
      <figure className="our-story-photo">
        <img src={collection} alt="A selection of Golden Loom Myanmar knitwear in different colours and patterns" fetchPriority="high"/>
        <figcaption><span>THE GOLDEN LOOM COLLECTION</span><span>Colour. Texture. Character.</span></figcaption>
      </figure>
    </section>

    <section className="our-story-connection" aria-labelledby="connection-title">
      <div><p className="boutique-eyebrow">BETWEEN TWO PLACES</p><h2 id="connection-title">Something to wear.<br/>Something to feel.</h2></div>
      <div className="our-story-copy"><p>A favourite knit has a way of becoming part of your day. An extra layer on a cool evening. A colour that lifts a simple outfit. Something familiar to reach for before heading out.</p><p>Our collection connects Myanmar-made sweaters with customers in Dubai. Whether Myanmar feels like home or you are discovering these styles for the first time, there is room for your own story in every outfit.</p></div>
    </section>

    <section className="our-story-values" aria-labelledby="values-title">
      <p className="boutique-eyebrow">WHAT MATTERS TO US</p><h2 id="values-title">Character in the collection.<br/>Clarity in the experience.</h2>
      <div className="our-story-values-grid">
        <article><span className="our-story-number">01 / THE PIECES</span><h3>Find what feels like you.</h3><p>Expressive patterns, easy layers and colours to make your own. Explore the details, compare the options and choose a piece that fits your style.</p></article>
        <article><span className="our-story-number">02 / THE DETAILS</span><h3>Know before you choose.</h3><p>See the colour, size, price and availability of your selected option. Unsure about fit or a product detail? Ask us before you order.</p></article>
        <article><span className="our-story-number">03 / THE EXPERIENCE</span><h3>A clear next step.</h3><p>See what is available in Dubai and what can be preordered. Follow your order in your account, with delivery or local pickup options shown at checkout.</p></article>
      </div>
    </section>

    <section className="our-story-shopping" aria-labelledby="shopping-title">
      <div><p className="boutique-eyebrow">SHOP WITH A LITTLE MORE CONFIDENCE</p><h2 id="shopping-title">Good details.<br/>Fewer surprises.</h2><Link className="boutique-text-link" to="/contact"><MessageCircle size={17} aria-hidden="true"/>Talk to Golden Loom <ArrowRight size={16} aria-hidden="true"/></Link></div>
      <div className="our-story-practical">
        <div><PackageCheck size={22} aria-hidden="true"/><p><strong>Availability that means something.</strong> In-stock quantities show what is available to buy. Preorder options are labelled separately, with an estimated lead time.</p></div>
        <div><ReceiptText size={22} aria-hidden="true"/><p><strong>Receipts reviewed by the shop.</strong> Preorder deposits are confirmed after the payment receipt is checked. Your order remains pending until it is reviewed.</p></div>
        <div><MapPin size={22} aria-hidden="true"/><p><strong>Delivery or pickup in Dubai.</strong> Choose from the options available at checkout. Review your delivery fee and order total before continuing.</p></div>
        <details className="our-story-preorder"><summary>New to preordering? Here is how it works.</summary><ol><li>Choose your colour, size and quantity, and review the estimated lead time. In-stock and preorder items use separate checkouts.</li><li>For a preorder, transfer the 20% item deposit and submit your receipt. Your preorder is then created as pending for the shop to review.</li><li>Once the receipt and order are confirmed, follow progress in your account. Pay the remaining balance when your order is ready, according to the payment instructions shown.</li></ol><p>Lead times are estimates. Delivery fees, where applicable, are shown in your order total. If you have a question, contact us before ordering.</p></details>
      </div>
    </section>

    <section className="our-story-closing"><p className="boutique-eyebrow">MAKE IT PART OF YOUR EVERYDAY</p><h2>Your next favourite<br/>might be waiting here.</h2><Link className="boutique-button" to="/shop">Explore the collection <ArrowRight size={18} aria-hidden="true"/></Link></section>
  </main>;
}
