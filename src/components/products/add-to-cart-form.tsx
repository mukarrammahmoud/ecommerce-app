"use client";

import { useState, useTransition } from "react";
import { ShoppingBag, Loader2 } from "lucide-react";
import { addToCart } from "@/app/actions/cart";
import { toast } from "sonner";

interface AddToCartFormProps {
  product: {
    id: string;
    name: string;
    sizes: string[];
    colors: string[];
    stock: number;
  };
}

export function AddToCartForm({ product }: AddToCartFormProps) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "");
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || "");
  const [quantity, setQuantity] = useState(1);
  const [isPending, startTransition] = useTransition();

  function handleSubmit() {
    if (!selectedSize || !selectedColor) {
      toast.error("Please select a size and color");
      return;
    }

    const formData = new FormData();
    formData.set("productId", product.id);
    formData.set("size", selectedSize);
    formData.set("color", selectedColor);
    formData.set("quantity", quantity.toString());

    startTransition(async () => {
      const result = await addToCart(formData);
      if (result.error) {
        toast.error(result.error);
      } else {
        toast.success(`${product.name} added to cart!`);
      }
    });
  }

  return (
    <div className="space-y-6">
      {/* Size Selection */}
      {product.sizes.length > 0 && (
        <div>
          <label className="mb-3 block text-sm font-medium">Size</label>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                className={`flex h-10 min-w-[3rem] items-center justify-center rounded-lg border text-sm font-medium transition-all ${
                  selectedSize === size
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border hover:border-primary/50"
                }`}
                id={`size-${size}`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Color Selection */}
      {product.colors.length > 0 && (
        <div>
          <label className="mb-3 block text-sm font-medium">
            Color: <span className="text-muted-foreground">{selectedColor}</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {product.colors.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => setSelectedColor(color)}
                className={`flex h-10 items-center justify-center rounded-lg border px-4 text-sm font-medium transition-all ${
                  selectedColor === color
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border hover:border-primary/50"
                }`}
                id={`color-${color}`}
              >
                {color}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Quantity */}
      <div>
        <label className="mb-3 block text-sm font-medium">Quantity</label>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="flex h-10 w-10 items-center justify-center rounded-lg border text-lg transition-colors hover:bg-accent"
            id="qty-decrease"
          >
            −
          </button>
          <span className="w-12 text-center text-sm font-medium">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() =>
              setQuantity(Math.min(product.stock, quantity + 1))
            }
            className="flex h-10 w-10 items-center justify-center rounded-lg border text-lg transition-colors hover:bg-accent"
            id="qty-increase"
          >
            +
          </button>
        </div>
      </div>

      {/* Add to Cart Button */}
      <button
        type="button"
        onClick={handleSubmit}
        disabled={isPending || product.stock === 0}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30 disabled:opacity-50 disabled:cursor-not-allowed"
        id="add-to-cart-btn"
      >
        {isPending ? (
          <Loader2 className="h-5 w-5 animate-spin" />
        ) : (
          <ShoppingBag className="h-5 w-5" />
        )}
        {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
      </button>
    </div>
  );
}
