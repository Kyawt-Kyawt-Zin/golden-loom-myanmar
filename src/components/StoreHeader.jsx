import { Menu, ShoppingBag, UserRound, X } from "lucide-react";
import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import goldenLoomEmblem from "../assets/golden-loom-emblem.png";
import ThemeToggle from "./ThemeToggle.jsx";

const navigationLinks = [{ label: "Home", to: "/" }, { label: "The collection", to: "/shop" }, { label: "Our story", to: "/about" }, { label: "Contact", to: "/contact" }];
const navigationClass = ({ isActive }) => `boutique-nav-link${isActive ? " is-active" : ""}`;

export default function StoreHeader({ cartItemCount = 0, session, theme, onToggleTheme }) {
  const [menuPath, setMenuPath] = useState(null);
  const location = useLocation();
  const currentPath = `${location.pathname}${location.search}`;
  const isMobileMenuOpen = menuPath === currentPath;
  const closeMenu = () => setMenuPath(null);
  return (
    <>
      <div className="boutique-announcement">Made in Myanmar <span aria-hidden="true">/</span> Delivered in Dubai</div>
      <header className="boutique-header">
        <div className="boutique-header-inner">
          <NavLink to="/" onClick={closeMenu} className="boutique-wordmark" aria-label="Golden Loom Myanmar home"><img src={goldenLoomEmblem} alt="" /><span><strong>Golden Loom<span className="boutique-wordmark-dot">.</span></strong><small>MYANMAR</small></span></NavLink>
          <nav className="boutique-desktop-nav" aria-label="Main navigation">{navigationLinks.map(link => <NavLink key={link.to} to={link.to} className={navigationClass}>{link.label}</NavLink>)}</nav>
          <div className="boutique-header-actions">
            <ThemeToggle theme={theme} onToggleTheme={onToggleTheme} />
            <NavLink to="/account" className="boutique-icon-button" aria-label={session ? "Open your account" : "Sign in or create an account"} title={session ? `Account: ${session.user.full_name}` : "Sign in"}><UserRound size={20} aria-hidden="true" /></NavLink>
            <NavLink to="/cart" className="boutique-icon-button" aria-label={`Open shopping bag${cartItemCount ? ` with ${cartItemCount} items` : ""}`}><ShoppingBag size={20} aria-hidden="true" />{cartItemCount > 0 && <span className="boutique-bag-count">{cartItemCount > 9 ? "9+" : cartItemCount}</span>}</NavLink>
            <button type="button" className="boutique-icon-button boutique-menu-button" onClick={() => setMenuPath(isMobileMenuOpen ? null : currentPath)} aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"} aria-expanded={isMobileMenuOpen} aria-controls="store-mobile-navigation">{isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}</button>
          </div>
        </div>
        {isMobileMenuOpen && <nav id="store-mobile-navigation" className="boutique-mobile-nav" aria-label="Mobile navigation">{navigationLinks.map(link => <NavLink key={link.to} to={link.to} onClick={closeMenu} className={navigationClass}>{link.label}</NavLink>)}<NavLink to="/account" onClick={closeMenu} className="boutique-nav-link">{session ? "Your account" : "Sign in / Create account"}</NavLink></nav>}
      </header>
    </>
  );
}
