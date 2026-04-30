"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useOptimistic, useTransition } from "react";
import { toggleFavorite } from "@/app/actions/favorites";
import { formatPrice } from "@/lib/format";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    price: number;
    images: string[];
    category: string;
    sizes: string[];
  };
  isFavorited?: boolean;
  isLoggedIn?: boolean;
}

export function ProductCard({
  product,
  isFavorited = false,
  isLoggedIn = false,
}: ProductCardProps) {
  const [optimisticFavorited, setOptimisticFavorited] = useOptimistic(
    isFavorited,
    (_current, next: boolean) => next,
  );
  const [, startTransition] = useTransition();

  function handleFavorite(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();

    if (!isLoggedIn) {
      window.location.href = "/login";
      return;
    }

    startTransition(async () => {
      setOptimisticFavorited(!optimisticFavorited);
      await toggleFavorite(product.id);
    });
  }

  return (
    <Link
      href={`/products/${product.id}`}
      className="group relative flex flex-col overflow-hidden rounded-xl border bg-card transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1"
      id={`product-card-${product.id}`}
    >
      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        {product.images[0] ? (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-muted to-muted/50">
            <span className="text-4xl text-muted-foreground/30">👗</span>
          </div>
        )}

        {/* Favorite Button */}
        <button
          type="button"
          onClick={handleFavorite}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-background/80 text-muted-foreground backdrop-blur-sm transition-all hover:bg-background hover:text-primary hover:scale-110"
          id={`favorite-btn-${product.id}`}
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              optimisticFavorited
                ? "fill-red-500 text-red-500"
                : ""
            }`}
          />
        </button>

        {/* Category Badge */}
        <div className="absolute left-3 top-3">
          <span className="rounded-full bg-background/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-foreground backdrop-blur-sm">
            {product.category}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-sm font-medium leading-tight text-foreground group-hover:text-primary transition-colors line-clamp-1">
          {product.name}
        </h3>

        <div className="mt-1.5 flex items-center gap-1.5">
          {product.sizes.slice(0, 4).map((size) => (
            <span
              key={size}
              className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground"
            >
              {size}
            </span>
          ))}
          {product.sizes.length > 4 && (
            <span className="text-[10px] text-muted-foreground">
              +{product.sizes.length - 4}
            </span>
          )}
        </div>

        <p className="mt-2 text-base font-semibold text-foreground">
          {formatPrice(product.price)}
        </p>
      </div>
    </Link>
  );
}
