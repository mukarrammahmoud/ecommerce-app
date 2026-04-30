import { ProductCard } from "./product-card";

interface Product {
  id: string;
  name: string;
  price: number;
  images: string[];
  category: string;
  sizes: string[];
}

interface ProductGridProps {
  products: Product[];
  favoriteIds?: string[];
  isLoggedIn?: boolean;
}

export function ProductGrid({
  products,
  favoriteIds = [],
  isLoggedIn = false,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <span className="text-6xl">🛍️</span>
        <h3 className="mt-4 text-lg font-semibold">No products found</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Try adjusting your filters or check back later.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isFavorited={favoriteIds.includes(product.id)}
          isLoggedIn={isLoggedIn}
        />
      ))}
    </div>
  );
}
