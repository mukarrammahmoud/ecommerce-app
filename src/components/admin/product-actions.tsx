"use client";

import { useTransition } from "react";
import { Trash2, Loader2 } from "lucide-react";
import { deleteProduct } from "@/app/actions/products";
import { toast } from "sonner";

interface AdminProductActionsProps {
  productId: string;
  productName: string;
}

export function AdminProductActions({
  productId,
  productName,
}: AdminProductActionsProps) {
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    if (!confirm(`Are you sure you want to archive "${productName}"?`)) return;

    startTransition(async () => {
      const result = await deleteProduct(productId);
      if (result.error) {
        toast.error(result.error);
      } else {
        toast.success(`${productName} archived successfully`);
      }
    });
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={isPending}
      className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive disabled:opacity-30"
      id={`delete-product-${productId}`}
    >
      {isPending ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <Trash2 className="h-4 w-4" />
      )}
    </button>
  );
}
