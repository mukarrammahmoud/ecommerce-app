"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { CATEGORY_LABELS, SIZE_LABELS } from "@/lib/format";

export function ProductFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentCategory = searchParams.get("category") || "";
  const currentSize = searchParams.get("size") || "";

  function updateFilter(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`/products?${params.toString()}`);
  }

  return (
    <div className="flex flex-wrap items-center gap-3" id="product-filters">
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => updateFilter("category", "")}
          className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
            !currentCategory
              ? "bg-primary text-primary-foreground shadow-sm"
              : "bg-muted text-muted-foreground hover:bg-accent hover:text-foreground"
          }`}
          id="filter-all"
        >
          All
        </button>
        {Object.entries(CATEGORY_LABELS).map(([value, label]) => (
          <button
            key={value}
            type="button"
            onClick={() => updateFilter("category", value)}
            className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
              currentCategory === value
                ? "bg-primary text-primary-foreground shadow-sm"
                : "bg-muted text-muted-foreground hover:bg-accent hover:text-foreground"
            }`}
            id={`filter-category-${value}`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Size Filter */}
      <div className="ml-auto flex items-center gap-2">
        <span className="text-xs font-medium text-muted-foreground">Size:</span>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => updateFilter("size", "")}
            className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-all ${
              !currentSize
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-accent"
            }`}
            id="filter-size-all"
          >
            All
          </button>
          {Object.entries(SIZE_LABELS).map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => updateFilter("size", value)}
              className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-all ${
                currentSize === value
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-accent"
              }`}
              id={`filter-size-${value}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
