import { getOrders } from "@/app/actions/orders";
import { formatPrice, formatDate, ORDER_STATUS_LABELS } from "@/lib/format";
import { AdminOrderStatusForm } from "@/components/admin/order-status-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Manage Orders — VELVET Admin",
  description: "View and manage customer orders.",
};

export default async function AdminOrdersPage() {
  const orders = await getOrders();

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">Orders</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Manage customer orders ({orders.length} total)
      </p>

      <div className="mt-8 space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="rounded-xl border bg-card p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-medium">Order #{order.id.slice(-8).toUpperCase()}</p>
                <p className="text-xs text-muted-foreground">{formatDate(order.createdAt)}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {order.user.name || order.user.email}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-lg font-bold">{formatPrice(order.total)}</span>
                <AdminOrderStatusForm orderId={order.id} currentStatus={order.status} />
              </div>
            </div>

            <div className="mt-4 rounded-lg bg-muted/50 p-3 space-y-1">
              {order.items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span>{item.product.name} × {item.quantity} ({item.size}, {item.color})</span>
                  <span className="font-medium">{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
        {orders.length === 0 && (
          <div className="rounded-xl border p-12 text-center text-sm text-muted-foreground">
            No orders yet
          </div>
        )}
      </div>
    </div>
  );
}
