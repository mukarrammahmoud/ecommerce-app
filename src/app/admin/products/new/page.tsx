"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { createProduct } from "@/app/actions/products";
import { CATEGORY_LABELS, SIZE_LABELS } from "@/lib/format";
import { toast } from "sonner";

export default function NewProductPage() {
  const router = useRouter();
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [colors, setColors] = useState<string[]>([""]);
  const [images, setImages] = useState<string[]>([""]);

  const [state, formAction, isPending] = useActionState(
    async (_prev: { error?: string; success?: boolean } | null, formData: FormData) => {
      formData.set("sizes", JSON.stringify(selectedSizes));
      formData.set("colors", JSON.stringify(colors.filter(Boolean)));
      formData.set("images", JSON.stringify(images.filter(Boolean)));
      return await createProduct(formData);
    },
    null,
  );

  useEffect(() => {
    if (state?.success) {
      toast.success("Product created!");
      router.push("/admin/products");
    }
    if (state?.error) toast.error(state.error);
  }, [state, router]);

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-3xl font-bold tracking-tight">New Product</h1>
      <p className="mt-1 text-sm text-muted-foreground">Add a new product to your catalog</p>

      <form action={formAction} className="mt-8 space-y-6">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium">Product Name</label>
          <input id="name" name="name" required placeholder="Classic Cotton T-Shirt" className="w-full rounded-lg border bg-transparent px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
        </div>

        <div>
          <label htmlFor="description" className="mb-1.5 block text-sm font-medium">Description</label>
          <textarea id="description" name="description" required rows={4} placeholder="Describe your product..." className="w-full rounded-lg border bg-transparent px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-none" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="price" className="mb-1.5 block text-sm font-medium">Price ($)</label>
            <input id="price" name="price" type="number" step="0.01" min="0" required placeholder="29.99" className="w-full rounded-lg border bg-transparent px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
          </div>
          <div>
            <label htmlFor="stock" className="mb-1.5 block text-sm font-medium">Stock</label>
            <input id="stock" name="stock" type="number" min="0" required placeholder="50" className="w-full rounded-lg border bg-transparent px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
          </div>
        </div>

        <div>
          <label htmlFor="category" className="mb-1.5 block text-sm font-medium">Category</label>
          <select id="category" name="category" required className="w-full rounded-lg border bg-transparent px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary">
            <option value="">Select category</option>
            {Object.entries(CATEGORY_LABELS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </div>

        <div>
          <label className="mb-3 block text-sm font-medium">Sizes</label>
          <div className="flex flex-wrap gap-2">
            {Object.entries(SIZE_LABELS).map(([v, l]) => (
              <button key={v} type="button" onClick={() => setSelectedSizes(p => p.includes(v) ? p.filter(s => s !== v) : [...p, v])} className={`flex h-10 min-w-[3rem] items-center justify-center rounded-lg border text-sm font-medium transition-all ${selectedSizes.includes(v) ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary/50"}`}>{l}</button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-3 block text-sm font-medium">Colors</label>
          <div className="space-y-2">
            {colors.map((c, i) => (
              <div key={`c-${i.toString()}`} className="flex gap-2">
                <input type="text" value={c} onChange={e => { const u=[...colors]; u[i]=e.target.value; setColors(u); }} placeholder="e.g. Black" className="flex-1 rounded-lg border bg-transparent px-4 py-2 text-sm outline-none focus:border-primary" />
                {colors.length > 1 && <button type="button" onClick={() => setColors(colors.filter((_,j) => j!==i))} className="rounded-lg border px-3 text-sm text-destructive hover:bg-destructive/10">✕</button>}
              </div>
            ))}
            <button type="button" onClick={() => setColors([...colors, ""])} className="text-sm text-primary">+ Add color</button>
          </div>
        </div>

        <div>
          <label className="mb-3 block text-sm font-medium">Image URLs</label>
          <div className="space-y-2">
            {images.map((img, i) => (
              <div key={`img-${i.toString()}`} className="flex gap-2">
                <input type="url" value={img} onChange={e => { const u=[...images]; u[i]=e.target.value; setImages(u); }} placeholder="https://example.com/image.jpg" className="flex-1 rounded-lg border bg-transparent px-4 py-2 text-sm outline-none focus:border-primary" />
                {images.length > 1 && <button type="button" onClick={() => setImages(images.filter((_,j) => j!==i))} className="rounded-lg border px-3 text-sm text-destructive hover:bg-destructive/10">✕</button>}
              </div>
            ))}
            <button type="button" onClick={() => setImages([...images, ""])} className="text-sm text-primary">+ Add image</button>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <input id="featured" name="featured" type="checkbox" value="true" className="h-4 w-4 rounded border accent-primary" />
          <label htmlFor="featured" className="text-sm font-medium">Featured product</label>
        </div>

        {state?.error && <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-3"><p className="text-sm text-destructive">{state.error}</p></div>}

        <div className="flex gap-3">
          <button type="submit" disabled={isPending} className="flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-primary text-sm font-semibold text-primary-foreground disabled:opacity-50" id="create-product-btn">
            {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
            Create Product
          </button>
          <button type="button" onClick={() => router.back()} className="h-11 rounded-lg border px-6 text-sm font-medium hover:bg-accent">Cancel</button>
        </div>
      </form>
    </div>
  );
}
