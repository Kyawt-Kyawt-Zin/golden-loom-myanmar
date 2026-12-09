import OurStoryPage from "./pages/OurStoryPage.jsx";
import { useCallback, useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { getMyCart } from "./services/api.js";
import StoreFooter from "./components/StoreFooter.jsx";
import StoreHeader from "./components/StoreHeader.jsx";
import useCustomerSession from "./hooks/useCustomerSession.js";
import AccountPage from "./pages/AccountPage.jsx";
import PasswordResetPage from "./pages/PasswordResetPage.jsx";
import MyOrdersPage from "./pages/MyOrdersPage.jsx";
import CustomerOrderDetailPage from "./pages/CustomerOrderDetailsPage.jsx";
import useTheme from "./hooks/useTheme.js";
import HomePage from "./pages/HomePage.jsx";
import ProductDetailPage from "./pages/ProductDetailPage.jsx";
import ShopPage from "./pages/ShopPage.jsx";
import CartPage from "./pages/CartPage.jsx";
import CheckoutPage from "./pages/CheckoutPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";

function App() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, left: 0, behavior: "instant" }); }, [pathname]);
  const { theme, toggleTheme } = useTheme();
  const { session, startSession, endSession } = useCustomerSession();
  const [cartItemCount, setCartItemCount] = useState(0);

  const refreshCartItemCount = useCallback(async () => {
    if (!session) {
      setCartItemCount(0);
      return;
    }

    try {
      const cartData = await getMyCart(session.token);

      setCartItemCount(cartData.summary.total_quantity);
    } catch {
      setCartItemCount(0);
    }
  }, [session]);

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => { if (active) refreshCartItemCount(); });
    return () => { active = false; };
  }, [refreshCartItemCount]);

  const handleCartChanged = useCallback((updatedCart) => {
    setCartItemCount(updatedCart?.summary?.total_quantity || 0);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--page-bg)] text-[var(--text-main)]">
      <StoreHeader
        cartItemCount={cartItemCount}
        session={session}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <div className="flex flex-1 flex-col">
        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route path="/shop" element={<ShopPage />} />
          <Route path="/forgot-password" element={<PasswordResetPage />} />
          <Route path="/reset-password" element={<PasswordResetPage reset />} />

          <Route
            path="/shop/:slug"
            element={
              <ProductDetailPage
                key={`${session?.user?.id ?? "guest"}:${pathname}`}
                onCartChanged={handleCartChanged}
                session={session}
              />
            }
          />

          <Route
            path="/account"
            element={
              <AccountPage
                onSessionEnd={endSession}
                onSessionStart={startSession}
                session={session}
              />
            }
          />

          <Route
            path="/account/orders"
            element={<MyOrdersPage session={session} />}
          />

          <Route
            path="/account/orders/:orderId"
            element={<CustomerOrderDetailPage session={session} />}
          />

          <Route path="/about" element={<OurStoryPage />} />

          <Route path="/contact" element={<ContactPage />} />

          <Route
            path="/cart"
            element={
              <CartPage onCartChanged={handleCartChanged} session={session} />
            }
          />

          <Route
            path="/checkout"
            element={
              <CheckoutPage
                key={`${session?.user?.id ?? "guest"}:${pathname}`}
                onCartChanged={handleCartChanged}
                session={session}
              />
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>

      <StoreFooter />
    </div>
  );
}

export default App;
