import LoadingState from "../components/LoadingState.jsx";
import LoadableImage from "../components/LoadableImage.jsx";
import {
  ShoppingBag,
  Check,
  Clock3,
  PackageCheck,
  Minus,
  Plus,
  ArrowLeft,
  X,
} from "lucide-react";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  addItemToCart,
  getCatalogImageUrl,
  getCatalogProductBySlug,
} from "../services/api.js";

const formatPrice = (price) => {
  const amount = Number(price);

  return Number.isFinite(amount)
    ? `AED ${amount.toFixed(2)}`
    : "Price unavailable";
};

const formatGender = (gender) =>
  `${gender.slice(0, 1).toUpperCase()}${gender.slice(1)}`;

const isVariantOutOfStock = (variant) =>
  Boolean(
    variant &&
    variant.fulfillment_type === "in_stock" &&
    Number(variant.stock_quantity) <= 0,
  );

const getAvailabilityMessage = (variant) => {
  if (isVariantOutOfStock(variant)) {
    return "Currently out of stock";
  }
  if (variant.fulfillment_type === "in_stock") {
    return `In stock in Dubai · ${variant.stock_quantity} available`;
  }

  return `Preorder from Myanmar · approximately ${variant.preorder_lead_days} days`;
};

export default function ProductDetailPage({ session, onCartChanged }) {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [catalogProduct, setCatalogProduct] = useState(null);
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedImageId, setSelectedImageId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [cartErrorMessage, setCartErrorMessage] = useState("");
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [purchaseAction, setPurchaseAction] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [splitAccepted,setSplitAccepted] = useState(false);
  const [addedItem, setAddedItem] = useState(null);
  const actionLock = useRef(false);
  const isMounted = useRef(true);
  useLayoutEffect(() => { isMounted.current = true; return () => { isMounted.current = false; }; }, []);
  const confirmationRef = useRef(null);
  const currentCustomerId = useRef(session?.user?.id);
  const currentSlug = useRef(slug);
  useLayoutEffect(() => {
    currentCustomerId.current = session?.user?.id;
    currentSlug.current = slug;
  }, [session?.user?.id, slug]);
  useEffect(() => {
    if (addedItem) confirmationRef.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "nearest" });
  }, [addedItem]);

  useEffect(() => {
    let isCurrentRequest = true;

    const loadProduct = async () => {
      try {
        const productData = await getCatalogProductBySlug(slug);

        if (isCurrentRequest) {
          setCatalogProduct(productData);
          setSelectedImageId(productData.images[0]?.id || null);
          setErrorMessage("");
        }
      } catch (error) {
        if (isCurrentRequest) {
          setErrorMessage(error.message || "Unable to load this sweater.");
        }
      } finally {
        if (isCurrentRequest) {
          setIsLoading(false);
        }
      }
    };

    loadProduct();

    return () => {
      isCurrentRequest = false;
    };
  }, [slug]);

  const variants = catalogProduct?.variants || [];
  const allVariantsOutOfStock =
    variants.length > 0 && variants.every(isVariantOutOfStock);

  const colors = [
    ...new Set([
      ...(catalogProduct?.images || []).flatMap((image) => {
        if (image.product_variant_id == null) {
          return [];
        }

        const linkedVariant = variants.find(
          (variant) => Number(variant.id) === Number(image.product_variant_id),
        );

        return linkedVariant ? [linkedVariant.color] : [];
      }),
      ...variants.map((variant) => variant.color),
    ]),
  ];
  const sizesForColor = variants
    .filter((variant) => variant.color === selectedColor)
    .map((variant) => variant.size);
  const selectedVariant = variants.find(
    (variant) =>
      variant.color === selectedColor && variant.size === selectedSize,
  );
  const preorderEnabled = Number(selectedVariant?.preorder_enabled) === 1;
  const splitRequired = preorderEnabled && selectedVariant?.fulfillment_type === "in_stock" && quantity > Number(selectedVariant.stock_quantity);
  const cannotIncrease = quantity >= 100000 || (!preorderEnabled && selectedVariant?.fulfillment_type === "in_stock" && quantity >= Number(selectedVariant.stock_quantity));

  const resetSelectionFeedback = () => {
    setCartErrorMessage("");
    setAddedItem(null);
    setQuantity(1);
    setSplitAccepted(false);
  };

  const selectedImage = useMemo(() => {
    const images = catalogProduct?.images || [];

    return images.find((image) => image.id === selectedImageId) || images[0];
  }, [catalogProduct?.images, selectedImageId]);
  const selectedImageVariant =
    selectedImage?.product_variant_id == null
      ? null
      : variants.find(
          (variant) =>
            Number(variant.id) === Number(selectedImage.product_variant_id),
        );

  const showThumbnailStockMessage =
    !allVariantsOutOfStock &&
    selectedImageVariant &&
    selectedColor === selectedImageVariant.color &&
    !selectedSize &&
    isVariantOutOfStock(selectedImageVariant);

  const handleColorSelection = (color) => {
    resetSelectionFeedback();
    const linkedImage = catalogProduct?.images.find((image) =>
      variants.some(
        (variant) =>
          variant.color === color &&
          Number(variant.id) === Number(image.product_variant_id),
      ),
    );

    setSelectedColor(color);
    setSelectedSize("");

    if (linkedImage) {
      setSelectedImageId(linkedImage.id);
    }
  };

  const handleSizeSelection = (size) => {
    resetSelectionFeedback();
    const exactVariant = variants.find(
      (variant) => variant.color === selectedColor && variant.size === size,
    );
    const linkedImage = catalogProduct?.images.find(
      (image) => Number(image.product_variant_id) === Number(exactVariant?.id),
    );

    setSelectedSize(size);

    if (linkedImage) {
      setSelectedImageId(linkedImage.id);
    }
  };

  const handleImageSelection = (image) => {
    const linkedVariant = variants.find(
      (variant) => Number(variant.id) === Number(image.product_variant_id),
    );

    setSelectedImageId(image.id);

    if (linkedVariant) {
      resetSelectionFeedback();
      setSelectedColor(linkedVariant.color);
      setSelectedSize("");
    }
  };

  const handlePurchase = async (action) => {
    if (!selectedVariant || isVariantOutOfStock(selectedVariant) || actionLock.current) return;
    if (!session) {
      navigate("/account", { state: { from: { pathname: `/shop/${slug}` } } });
      return;
    }
    if (splitRequired && !splitAccepted) { setCartErrorMessage("Please accept the separate in-stock and preorder quantities before continuing."); return; }
    actionLock.current = true;
    setIsAddingToCart(true);
    setPurchaseAction(action);
    setCartErrorMessage("");
    setAddedItem(null);
    try {
      const updatedCart = await addItemToCart(session.token, {
        productVariantId: selectedVariant.id,
        quantity,
        fulfillmentType: splitRequired ? "split" : selectedVariant.fulfillment_type,
        expectedInStockQuantity: splitRequired ? Number(selectedVariant.stock_quantity) : undefined,
      });
      if (!isMounted.current || currentCustomerId.current !== session.user.id) return;
      onCartChanged?.(updatedCart);
      if (currentSlug.current !== slug) return;
      if (action === "buy") {
        navigate("/checkout", { state: { fulfillmentType: splitRequired ? "in_stock" : selectedVariant.fulfillment_type } });
      } else {
        setAddedItem({ name: catalogProduct.product.name, color: selectedVariant.color, size: selectedVariant.size, quantity, fulfillmentLabel: (updatedCart.added_items || [{fulfillmentType:selectedVariant.fulfillment_type,quantity}]).map(item=>`${item.quantity} ${item.fulfillmentType === "preorder" ? "preorder" : "in stock"}`).join(" + "), imageUrl: getCatalogImageUrl(selectedImage?.image_path) });
      }
    } catch (error) {
      if (isMounted.current && currentCustomerId.current === session.user.id && currentSlug.current === slug) setCartErrorMessage(error.message || "Unable to add this item. Please try again.");
    } finally {
      actionLock.current = false;
      if (isMounted.current) {
        setIsAddingToCart(false);
        setPurchaseAction(null);
      }
    }
  };

  const handleQuantityChange = (change) => {
    if (actionLock.current || !selectedVariant) return;
    if (change > 0 && (cannotIncrease || isVariantOutOfStock(selectedVariant))) return;
    setQuantity(value => Math.max(1, value + change));
    setSplitAccepted(false);
    setCartErrorMessage("");
  };

  if (isLoading) {
    return (
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <LoadingState label="Loading sweater details" />
      </main>
    );
  }

  if (errorMessage || !catalogProduct) {
    return (
      <main className="mx-auto flex w-full max-w-7xl flex-1 items-center px-4 py-16 sm:px-6 lg:px-8">
        <section className="w-full rounded-3xl border border-red-200 bg-red-50 p-8 text-center text-red-800">
          <h1 className="text-2xl font-bold">This sweater is unavailable</h1>
          <p className="mt-3">
            {errorMessage || "Please return to the catalog."}
          </p>
          <Link
            className="mt-6 inline-flex items-center justify-center rounded-xl bg-red-700 px-5 py-3 font-semibold text-white transition hover:bg-red-800"
            to="/shop"
          >
            Return to shop
          </Link>
        </section>
      </main>
    );
  }

  const { product, images } = catalogProduct;
  const selectedImageUrl = getCatalogImageUrl(selectedImage?.image_path);
  const depositAmount = selectedVariant
    ? (Number(selectedVariant.price) * (splitRequired ? quantity-Number(selectedVariant.stock_quantity) : quantity) *
        Number(selectedVariant.deposit_percentage)) /
      100
    : null;

  return (
    <main className="mx-auto min-w-0 w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <Link
        className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand)] transition hover:text-[var(--accent)]"
        to="/shop"
      >
        <ArrowLeft aria-hidden="true" size={17} /> Back to sweaters
      </Link>

      <section className="product-detail-layout mt-6 grid min-w-0 grid-cols-1 gap-8 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm sm:p-8 lg:grid-cols-2 lg:p-10">
        <div className="product-detail-gallery min-w-0">
          <div className="product-detail-image overflow-hidden bg-[var(--surface-muted)]">
            {selectedImageUrl ? (
              <LoadableImage alt={selectedImage?.alt_text || product.name} className="h-full w-full" imageClassName="object-contain" src={selectedImageUrl} />
            ) : (
              <div className="flex h-full items-center justify-center text-sm font-medium text-[var(--text-muted)]">
                Image coming soon
              </div>
            )}
          </div>

          {images.length > 1 && (
            <div className="mt-4 flex min-w-0 max-w-full gap-3 overflow-x-auto pb-1">
              {images.map((image) => {
                const imageUrl = getCatalogImageUrl(image.image_path);
                const isSelected = image.id === selectedImage?.id;

                return (
                  <button
                    aria-label={`View ${image.alt_text || product.name} image`}
                    className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 transition sm:h-20 sm:w-20 ${
                      isSelected
                        ? "border-[var(--accent)]"
                        : "border-transparent hover:border-[var(--border)]"
                    }`}
                    key={image.id}
                    disabled={isAddingToCart}
                    onClick={() => handleImageSelection(image)}
                    type="button"
                  >
                    {imageUrl && (
                      <img
                        alt=""
                        className="h-full w-full object-contain"
                        src={imageUrl}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-col">
          <div className="flex flex-wrap items-center gap-2 text-sm font-semibold">
            <span className="text-[var(--accent)]">
              {product.category_name}
            </span>
            <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-[var(--brand)]">
              {formatGender(product.target_gender)}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold text-[var(--brand)] sm:text-4xl">
            {product.name}
          </h1>

          <p className="mt-4 leading-7 text-[var(--text-muted)]">
            {product.description || "A Golden Loom Myanmar sweater."}
          </p>

          {allVariantsOutOfStock && (
            <p
              role="status"
              className="mt-5 rounded-xl bg-amber-50 p-3 text-sm font-semibold text-amber-900"
            >
              All options for this sweater are currently out of stock.
            </p>
          )}

          {showThumbnailStockMessage && (
            <p
              role="status"
              className="mt-5 rounded-xl bg-amber-50 p-3 text-sm font-semibold text-amber-900"
            >
              {selectedImageVariant.color} · {selectedImageVariant.size} is
              currently out of stock.
            </p>
          )}

          <div className="mt-7 border-y border-[var(--border)] py-6">
            <p className="text-sm font-bold text-[var(--text-main)]">
              Choose colour
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              {colors.map((color) => (
                <button
                  className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                    selectedColor === color
                      ? "border-[var(--brand)] bg-[var(--brand)] text-white"
                      : "border-[var(--border)] text-[var(--brand)] hover:bg-[var(--surface-muted)]"
                  }`}
                  key={color}
                  disabled={isAddingToCart}
                    onClick={() => handleColorSelection(color)}
                  type="button"
                >
                  {selectedColor === color && (
                    <Check className="mr-1 inline" size={16} />
                  )}
                  {color}
                </button>
              ))}
            </div>

            <p className="mt-6 text-sm font-bold text-[var(--text-main)]">
              Choose size
            </p>
            {selectedColor ? (
              <div className="mt-3 flex flex-wrap gap-3">
                {sizesForColor.map((size) => (
                  <button
                    className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                      selectedSize === size
                        ? "border-[var(--brand)] bg-[var(--brand)] text-white"
                        : "border-[var(--border)] text-[var(--brand)] hover:bg-[var(--surface-muted)]"
                    }`}
                    key={size}
                    disabled={isAddingToCart}
                    onClick={() => handleSizeSelection(size)}
                    type="button"
                  >
                    {selectedSize === size && (
                      <Check className="mr-1 inline" size={16} />
                    )}
                    {size}
                  </button>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm text-[var(--text-muted)]">
                Choose a colour first to see its available sizes.
              </p>
            )}
          </div>

          {selectedVariant ? (
            <section className="mt-6 rounded-2xl bg-[var(--surface-muted)] p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[var(--text-muted)]">
                    Your selected option
                  </p>
                  <p className="mt-1 text-lg font-bold text-[var(--brand)]">
                    {selectedVariant.color} · {selectedVariant.size}
                  </p>
                </div>

                <p className="text-xl font-bold text-[var(--brand)]">
                  {formatPrice(selectedVariant.price)}
                </p>
              </div>

              <p className="mt-4 flex items-start gap-2 text-sm font-medium text-[var(--text-main)]">
                {isVariantOutOfStock(
                  selectedVariant,
                ) ? null : selectedVariant.fulfillment_type === "in_stock" ? (
                  <PackageCheck
                    className="mt-0.5 shrink-0 text-emerald-700"
                    size={18}
                  />
                ) : (
                  <Clock3
                    className="mt-0.5 shrink-0 text-[var(--accent)]"
                    size={18}
                  />
                )}
                {getAvailabilityMessage(selectedVariant)}
              </p>

              {(selectedVariant.fulfillment_type === "preorder" || splitRequired) && (
                <p className="mt-3 rounded-xl bg-[var(--surface)] p-3 text-sm leading-6 text-[var(--text-muted)]">
                  A {selectedVariant.deposit_percentage}% deposit of{" "}
                  {formatPrice(depositAmount)} is required to reserve this
                  preorder. The remaining balance is paid on delivery or pickup.
                </p>
              )}

              {cartErrorMessage && (
                <p role="alert" className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800">
                  {cartErrorMessage}
                </p>
              )}

              {splitRequired && <label className="mt-4 flex items-start gap-3 rounded-lg border border-[var(--accent)] bg-[var(--surface)] p-4 text-sm text-[var(--text-main)]"><input type="checkbox" checked={splitAccepted} onChange={event=>{setSplitAccepted(event.target.checked);setCartErrorMessage("");}} disabled={isAddingToCart} className="mt-1" /><span>I accept {selectedVariant.stock_quantity} in-stock units and {quantity-Number(selectedVariant.stock_quantity)} preorder unit{quantity-Number(selectedVariant.stock_quantity) === 1 ? "" : "s"}, handled as separate orders with separate delivery expectations and a 20% deposit on the preorder items.</span></label>}
              <div className="product-purchase-controls">
                <div>
                  <p id="product-quantity-label" className="mb-2 text-sm font-semibold">Quantity</p>
                  <div className="product-quantity-control" role="group" aria-labelledby="product-quantity-label">
                    <button aria-label="Decrease quantity" type="button" disabled={isAddingToCart || quantity <= 1 || isVariantOutOfStock(selectedVariant)} onClick={() => handleQuantityChange(-1)}><Minus size={18} aria-hidden="true" /></button>
                    <output aria-live="polite" aria-label="Selected quantity">{quantity}</output>
                    <button aria-label="Increase quantity" type="button" disabled={isAddingToCart || cannotIncrease || isVariantOutOfStock(selectedVariant)} onClick={() => handleQuantityChange(1)}><Plus size={18} aria-hidden="true" /></button>
                  </div>
                </div>
                <div className="product-purchase-buttons">
                  <button className="product-buy-button" type="button" disabled={isAddingToCart || isVariantOutOfStock(selectedVariant)} onClick={() => handlePurchase("buy")}>{isAddingToCart && purchaseAction === "buy" ? "Preparing checkout…" : "Buy now"}</button>
                  <button className="product-add-button" type="button" disabled={isAddingToCart || isVariantOutOfStock(selectedVariant)} onClick={() => handlePurchase("add")}><ShoppingBag size={18} aria-hidden="true" />{isAddingToCart && purchaseAction === "add" ? "Adding…" : "Add to cart"}</button>
                </div>
              </div>
              {!session && !isVariantOutOfStock(selectedVariant) && <p className="mt-3 text-xs text-[var(--text-muted)]">Sign in to add items or continue to checkout.</p>}
              {isVariantOutOfStock(selectedVariant) && <p className="mt-3 text-sm font-semibold text-[var(--text-muted)]">This option is currently out of stock.</p>}

            </section>
          ) : (
            <div className="mt-6 rounded-2xl border border-dashed border-[var(--border)] p-5 text-sm leading-6 text-[var(--text-muted)]">
              Choose both a colour and size to see the exact price and
              availability.
            </div>
          )}
          {addedItem && (
            <section className="product-cart-confirmation" ref={confirmationRef} aria-label="Cart confirmation">
              <button className="product-confirmation-dismiss" aria-label="Dismiss cart confirmation" type="button" onClick={() => setAddedItem(null)}><X size={18} aria-hidden="true" /></button>
              <div className="product-confirmation-item" role="status">
                {addedItem.imageUrl && <img src={addedItem.imageUrl} alt="" />}
                <div><h2><Check size={19} aria-hidden="true" />Added to cart</h2><p>{addedItem.name}</p><p>{addedItem.color} · {addedItem.size} · Quantity {addedItem.quantity}</p></div>
              </div>
              <div className="product-confirmation-actions"><button type="button" onClick={() => setAddedItem(null)}>Continue shopping</button><Link to="/cart">View cart <ShoppingBag size={17} aria-hidden="true" /></Link></div>
            </section>
          )}
        </div>
      </section>
    </main>
  );
}
