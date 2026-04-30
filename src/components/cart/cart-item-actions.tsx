"use client";

import { useTransition, useOptimistic } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { updateCartItem, removeFromCart } from "@/app/actions/cart";
import { toast } from "sonner";

interface CartItemActionsProps {
  cartItem: {
    id: string;
    quantity: number;
    product: {
      stock: number;
      name: string;
    };
  };
}

export function CartItemActions({ cartItem }: CartItemActionsProps) {
  const [isPending, startTransition] = useTransition();
  const [optimisticQuantity, setOptimisticQuantity] = useOptimistic(
    cartItem.quantity,
    (_current, newQty: number) => newQty,
  );

  function handleUpdateQuantity(newQty: number) {
    if (newQty < 1 || newQty > cartItem.product.stock) return;

    startTransition(async () => {
      setOptimisticQuantity(newQty);
      const formData = new FormData();
      formData.set("cartItemId", cartItem.id);
      formData.set("quantity", newQty.toString());
      const result = await updateCartItem(formData);
      if (result.error) toast.error(result.error);
    });
  }

  function handleRemove() {
    startTransition(async () => {
      const formData = new FormData();
      formData.set("cartItemId", cartItem.id);
      const result = await removeFromCart(formData);
      if (result.error) {
        toast.error(result.error);
      } else {
        toast.success(`${cartItem.product.name} removed from cart`);
      }
    });
  }

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center rounded-lg border">
        <button
          type="button"
          onClick={() => handleUpdateQuantity(optimisticQuantity - 1)}
          disabled={isPending || optimisticQuantity <= 1}
          className="flex h-8 w-8 items-center justify-center text-muted-foreground transition-colors hover:text-foreground disabled:opacity-30"
          id={`cart-decrease-${cartItem.id}`}
        >
          <Minus className="h-3 w-3" />
        </button>
        <span className="w-8 text-center text-xs font-medium">
          {optimisticQuantity}
        </span>
        <button
          type="button"
          onClick={() => handleUpdateQuantity(optimisticQuantity + 1)}
          disabled={isPending || optimisticQuantity >= cartItem.product.stock}
          className="flex h-8 w-8 items-center justify-center text-muted-foreground transition-colors hover:text-foreground disabled:opacity-30"
          id={`cart-increase-${cartItem.id}`}
        >
          <Plus className="h-3 w-3" />
        </button>
      </div>

      <button
        type="button"
        onClick={handleRemove}
        disabled={isPending}
        className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive disabled:opacity-30"
        id={`cart-remove-${cartItem.id}`}
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
}
