"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";
import { createOrder } from "@/app/actions/orders";
import { toast } from "sonner";

export default function CheckoutPage() {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    async (_prev: { error?: string; success?: boolean; orderId?: string } | null, formData: FormData) => {
      const result = await createOrder(formData);
      return result;
    },
    null,
  );

  useEffect(() => {
    if (state?.success && state.orderId) {
      toast.success("Order placed successfully!");
      router.push(`/orders`);
    }
    if (state?.error) {
      toast.error(state.error);
    }
  }, [state, router]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight">Checkout</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Complete your order
      </p>

      <form action={formAction} className="mt-8 space-y-6">
        <div className="rounded-xl border bg-card p-6 space-y-4">
          <h2 className="text-lg font-semibold">Shipping Information</h2>

          <div>
            <label htmlFor="shippingAddress" className="mb-1.5 block text-sm font-medium">
              Shipping Address
            </label>
            <textarea
              id="shippingAddress"
              name="shippingAddress"
              rows={3}
              required
              placeholder="123 Main St, City, State, ZIP"
              className="w-full rounded-lg border bg-transparent px-4 py-2.5 text-sm outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary resize-none"
            />
          </div>

          <div>
            <label htmlFor="phone" className="mb-1.5 block text-sm font-medium">
              Phone Number
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              placeholder="+1 (555) 123-4567"
              className="w-full rounded-lg border bg-transparent px-4 py-2.5 text-sm outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>

        {state?.error && (
          <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-3">
            <p className="text-sm text-destructive">{state.error}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 disabled:opacity-50"
          id="place-order-btn"
        >
          {isPending ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : null}
          Place Order
        </button>
      </form>
    </div>
  );
}
