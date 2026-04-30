import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, Truck, Shield, RotateCcw } from "lucide-react";
import { getProducts } from "@/app/actions/products";
import { getUserFavoriteIds } from "@/app/actions/favorites";
import { auth } from "@/lib/auth";
import { ProductGrid } from "@/components/products/product-grid";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "VELVET — Premium Clothing Store",
  description:
    "Discover curated fashion that blends comfort with sophistication. Shop tops, dresses, outerwear, and more at VELVET.",
};

async function FeaturedProducts() {
  try {
    const [products, session, favoriteIds] = await Promise.all([
      getProducts({ featured: true, take: 8 }),
      auth(),
      getUserFavoriteIds(),
    ]);

    return (
      <ProductGrid
        products={products}
        favoriteIds={favoriteIds}
        isLoggedIn={!!session?.user}
      />
    );
  } catch {
    return (
      <ProductGrid products={[]} favoriteIds={[]} isLoggedIn={false} />
    );
  }
}

function FeaturedSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={`skeleton-${i.toString()}`} className="animate-pulse rounded-xl border">
          <div className="aspect-[3/4] rounded-t-xl bg-muted" />
          <div className="p-4 space-y-2">
            <div className="h-4 w-3/4 rounded bg-muted" />
            <div className="h-3 w-1/2 rounded bg-muted" />
            <div className="h-5 w-1/3 rounded bg-muted" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(var(--primary-rgb,100,100,200),0.08),transparent_60%)]" />
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
          <div className="relative z-10 max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border bg-background/50 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-sm">
              <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              New Collection 2026
            </div>

            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Elevate Your{" "}
              <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Everyday Style
              </span>
            </h1>

            <p className="mt-4 max-w-lg text-base text-muted-foreground sm:text-lg">
              Discover curated fashion that blends comfort with sophistication.
              Premium fabrics, timeless designs, delivered to your door.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/products"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5"
                id="shop-now-btn"
              >
                Shop Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/products?category=DRESSES"
                className="inline-flex h-11 items-center gap-2 rounded-full border bg-background px-6 text-sm font-medium text-foreground transition-all hover:bg-accent hover:-translate-y-0.5"
                id="browse-dresses-btn"
              >
                Browse Dresses
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="border-y bg-muted/30">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-8 px-4 py-6 sm:gap-16 sm:px-6 lg:px-8">
          {[
            { icon: Truck, label: "Free Shipping", sub: "On orders $75+" },
            { icon: Shield, label: "Secure Checkout", sub: "SSL encrypted" },
            {
              icon: RotateCcw,
              label: "Easy Returns",
              sub: "30-day guarantee",
            },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <item.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-medium">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Category Cards */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Shop by Category
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Find exactly what you're looking for
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { name: "Tops", emoji: "👕", value: "TOPS" },
            { name: "Bottoms", emoji: "👖", value: "BOTTOMS" },
            { name: "Dresses", emoji: "👗", value: "DRESSES" },
            { name: "Outerwear", emoji: "🧥", value: "OUTERWEAR" },
            { name: "Activewear", emoji: "🏃", value: "ACTIVEWEAR" },
            { name: "Accessories", emoji: "👜", value: "ACCESSORIES" },
          ].map((cat) => (
            <Link
              key={cat.value}
              href={`/products?category=${cat.value}`}
              className="group flex flex-col items-center gap-3 rounded-xl border bg-card p-6 transition-all duration-300 hover:shadow-md hover:-translate-y-1 hover:border-primary/20"
              id={`cat-${cat.value}`}
            >
              <span className="text-4xl transition-transform duration-300 group-hover:scale-110">
                {cat.emoji}
              </span>
              <span className="text-sm font-medium group-hover:text-primary transition-colors">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Featured Collection
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Handpicked styles for this season
            </p>
          </div>
          <Link
            href="/products"
            className="hidden items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary/80 sm:flex"
          >
            View All
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <Suspense fallback={<FeaturedSkeleton />}>
          <FeaturedProducts />
        </Suspense>

        <div className="mt-8 flex justify-center sm:hidden">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full border px-6 py-2.5 text-sm font-medium transition-colors hover:bg-accent"
          >
            View All Products
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
