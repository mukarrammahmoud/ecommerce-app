import { Suspense } from "react";
import { getProducts } from "@/app/actions/products";
import { getUserFavoriteIds } from "@/app/actions/favorites";
import { auth } from "@/lib/auth";
import { ProductGrid } from "@/components/products/product-grid";
import { ProductFilters } from "@/components/products/product-filters";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop All Products — VELVET",
  description:
    "Browse our full collection of premium clothing. Filter by category, size, and more.",
};

interface ProductsPageProps {
  searchParams: Promise<{
    category?: string;
    size?: string;
    search?: string;
  }>;
}

async function ProductsList({
  category,
  size,
  search,
}: {
  category?: string;
  size?: string;
  search?: string;
}) {
  try {
    const [products, session, favoriteIds] = await Promise.all([
      getProducts({ category, size, search }),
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
    return <ProductGrid products={[]} favoriteIds={[]} isLoggedIn={false} />;
  }
}

function ProductsSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={`skeleton-${i.toString()}`} className="animate-pulse rounded-xl border">
          <div className="aspect-[3/4] rounded-t-xl bg-muted" />
          <div className="space-y-2 p-4">
            <div className="h-4 w-3/4 rounded bg-muted" />
            <div className="h-3 w-1/2 rounded bg-muted" />
            <div className="h-5 w-1/3 rounded bg-muted" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">
          {params.category
            ? `${params.category.charAt(0)}${params.category.slice(1).toLowerCase()}`
            : "All Products"}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Discover our curated collection of premium clothing
        </p>
      </div>

      {/* Filters */}
      <div className="mb-8">
        <Suspense>
          <ProductFilters />
        </Suspense>
      </div>

      {/* Products Grid */}
      <Suspense fallback={<ProductsSkeleton />}>
        <ProductsList
          category={params.category}
          size={params.size}
          search={params.search}
        />
      </Suspense>
    </div>
  );
}
