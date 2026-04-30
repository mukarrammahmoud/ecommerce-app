"use client";

import { useTransition } from "react";
import { updateOrderStatus } from "@/app/actions/orders";
import { ORDER_STATUS_LABELS } from "@/lib/format";
import { toast } from "sonner";

interface Props {
  orderId: string;
  currentStatus: string;
}

export function AdminOrderStatusForm({ orderId, currentStatus }: Props) {
  const [isPending, startTransition] = useTransition();

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const newStatus = e.target.value;
    startTransition(async () => {
      const formData = new FormData();
      formData.set("orderId", orderId);
      formData.set("status", newStatus);
      const result = await updateOrderStatus(formData);
      if (result.error) toast.error(result.error);
      else toast.success("Order status updated");
    });
  }

  return (
    <select
      value={currentStatus}
      onChange={handleChange}
      disabled={isPending}
      className="rounded-lg border bg-transparent px-3 py-1.5 text-xs font-medium outline-none focus:border-primary disabled:opacity-50"
      id={`order-status-${orderId}`}
    >
      {Object.entries(ORDER_STATUS_LABELS).map(([v, l]) => (
        <option key={v} value={v}>{l}</option>
      ))}
    </select>
  );
}
