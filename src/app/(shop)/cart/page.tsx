import Link from "next/link";
import Image from "next/image";
import { ShoppingBag } from "lucide-react";
import { getCartItems } from "@/app/actions/cart";
import { auth } from "@/lib/auth";
import { formatPrice } from "@/lib/format";
import { CartItemActions } from "@/components/cart/cart-item-actions";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shopping Cart — VELVET",
  description: "Review your shopping cart and proceed to checkout.",
};

export default async function CartPage() {
  const session = await auth();

  if (!session?.user) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-4 py-20 sm:px-6 lg:px-8">
        <ShoppingBag className="h-16 w-16 text-muted-foreground/30" />
        <h1 className="mt-4 text-2xl font-bold">Your Cart</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Please sign in to view your cart.
        </p>
        <Link
          href="/login"
          className="mt-6 inline-flex h-10 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground"
        >
          Sign In
        </Link>
      </div>
    );
  }

  const cartItems = await getCartItems();

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-4 py-20 sm:px-6 lg:px-8">
        <ShoppingBag className="h-16 w-16 text-muted-foreground/30" />
        <h1 className="mt-4 text-2xl font-bold">Your Cart is Empty</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Looks like you haven't added any items yet.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-flex h-10 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight">Shopping Cart</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        {cartItems.length} item{cartItems.length !== 1 ? "s" : ""} in your cart
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        {/* Cart Items */}
        <div className="space-y-4 lg:col-span-2">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 rounded-xl border bg-card p-4"
              id={`cart-item-${item.id}`}
            >
              <div className="relative h-28 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-muted">
                {item.product.images[0] ? (
                  <Image
                    src={item.product.images[0]}
                    alt={item.product.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <span className="text-2xl">👗</span>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <Link
                    href={`/products/${item.productId}`}
                    className="text-sm font-medium hover:text-primary transition-colors line-clamp-1"
                  >
                    {item.product.name}
                  </Link>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Size: {item.size} · Color: {item.color}
                  </p>
                </div>

                <div className="flex items-end justify-between">
                  <p className="text-sm font-semibold">
                    {formatPrice(item.product.price * item.quantity)}
                  </p>
                  <CartItemActions cartItem={item} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="h-fit rounded-xl border bg-card p-6">
          <h2 className="text-lg font-semibold">Order Summary</h2>
          <div className="mt-4 space-y-3 border-b pb-4">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Shipping</span>
              <span className="text-emerald-600">
                {subtotal >= 75 ? "Free" : formatPrice(9.99)}
              </span>
            </div>
          </div>
          <div className="mt-4 flex justify-between font-semibold">
            <span>Total</span>
            <span>{formatPrice(subtotal >= 75 ? subtotal : subtotal + 9.99)}</span>
          </div>

          <Link
            href="/checkout"
            className="mt-6 flex h-11 w-full items-center justify-center rounded-xl bg-primary text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-xl"
            id="proceed-to-pay-btn"
          >
            Proceed to Pay
          </Link>

          <Link
            href="/products"
            className="mt-3 flex h-10 w-full items-center justify-center rounded-lg border text-sm font-medium transition-colors hover:bg-accent"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
