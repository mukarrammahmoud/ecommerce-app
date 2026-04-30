import Link from "next/link";
import Image from "next/image";
import { Heart } from "lucide-react";
import { getFavorites } from "@/app/actions/favorites";
import { auth } from "@/lib/auth";
import { formatPrice } from "@/lib/format";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Favorites — VELVET",
  description: "View your saved favorite items.",
};

export default async function FavoritesPage() {
  const session = await auth();

  if (!session?.user) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-4 py-20 sm:px-6 lg:px-8">
        <Heart className="h-16 w-16 text-muted-foreground/30" />
        <h1 className="mt-4 text-2xl font-bold">Your Favorites</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Sign in to save your favorite items.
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

  const favorites = await getFavorites();

  if (favorites.length === 0) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-4 py-20 sm:px-6 lg:px-8">
        <Heart className="h-16 w-16 text-muted-foreground/30" />
        <h1 className="mt-4 text-2xl font-bold">No Favorites Yet</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Start browsing and heart the items you love.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-flex h-10 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight">Favorites</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        {favorites.length} saved item{favorites.length !== 1 ? "s" : ""}
      </p>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
        {favorites.map((fav) => (
          <Link
            key={fav.id}
            href={`/products/${fav.product.id}`}
            className="group overflow-hidden rounded-xl border bg-card transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
          >
            <div className="relative aspect-[3/4] bg-muted">
              {fav.product.images[0] ? (
                <Image
                  src={fav.product.images[0]}
                  alt={fav.product.name}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <span className="text-4xl">👗</span>
                </div>
              )}
              <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm">
                <Heart className="h-4 w-4 fill-red-500 text-red-500" />
              </div>
            </div>
            <div className="p-4">
              <h3 className="text-sm font-medium line-clamp-1 group-hover:text-primary transition-colors">
                {fav.product.name}
              </h3>
              <p className="mt-1 text-sm font-semibold">
                {formatPrice(fav.product.price)}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
