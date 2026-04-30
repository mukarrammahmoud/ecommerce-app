import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getProductById, getProducts } from "@/app/actions/products";
import { formatPrice, CATEGORY_LABELS } from "@/lib/format";
import { AddToCartForm } from "@/components/products/add-to-cart-form";
import type { Metadata } from "next";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = await getProductById(id);
  if (!product) return { title: "Product Not Found" };

  return {
    title: `${product.name} — VELVET`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) notFound();

  const relatedProducts = await getProducts({
    category: product.category,
    take: 4,
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <Link
        href="/products"
        className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Shop
      </Link>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Images */}
        <div className="space-y-4">
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-muted">
            {product.images[0] ? (
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-muted to-muted/50">
                <span className="text-8xl text-muted-foreground/30">👗</span>
              </div>
            )}
          </div>

          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {product.images.slice(1, 5).map((img, idx) => (
                <div
                  key={`img-${idx.toString()}`}
                  className="relative aspect-square overflow-hidden rounded-lg bg-muted"
                >
                  <Image
                    src={img}
                    alt={`${product.name} view ${idx + 2}`}
                    fill
                    sizes="25vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <span className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
            {CATEGORY_LABELS[product.category] || product.category}
          </span>

          <h1 className="text-3xl font-bold tracking-tight">{product.name}</h1>

          <p className="mt-4 text-3xl font-bold text-foreground">
            {formatPrice(product.price)}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          {/* Stock status */}
          <div className="mt-4">
            {product.stock > 0 ? (
              <span className="inline-flex items-center gap-1.5 text-sm text-emerald-600">
                <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                In Stock ({product.stock} available)
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-sm text-destructive">
                <span className="flex h-1.5 w-1.5 rounded-full bg-destructive" />
                Out of Stock
              </span>
            )}
          </div>

          {/* Add to Cart Form */}
          <div className="mt-8">
            <AddToCartForm product={product} />
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.filter((p) => p.id !== product.id).length > 0 && (
        <section className="mt-20">
          <h2 className="mb-6 text-2xl font-bold tracking-tight">
            You Might Also Like
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {relatedProducts
              .filter((p) => p.id !== product.id)
              .slice(0, 4)
              .map((p) => (
                <Link
                  key={p.id}
                  href={`/products/${p.id}`}
                  className="group overflow-hidden rounded-xl border transition-all hover:shadow-md hover:-translate-y-1"
                >
                  <div className="relative aspect-[3/4] bg-muted">
                    {p.images[0] ? (
                      <Image
                        src={p.images[0]}
                        alt={p.name}
                        fill
                        sizes="25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <span className="text-3xl">👗</span>
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm font-medium line-clamp-1">
                      {p.name}
                    </h3>
                    <p className="mt-1 text-sm font-semibold">
                      {formatPrice(p.price)}
                    </p>
                  </div>
                </Link>
              ))}
          </div>
        </section>
      )}
    </div>
  );
}
