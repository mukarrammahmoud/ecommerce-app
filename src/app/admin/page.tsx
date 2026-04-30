import { db } from "@/lib/db";
import { formatPrice } from "@/lib/format";
import { Package, ShoppingCart, Users, DollarSign } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Dashboard — VELVET",
  description: "Admin dashboard overview.",
};

export default async function AdminDashboardPage() {
  const [productCount, orderCount, userCount, revenue] = await Promise.all([
    db.product.count({ where: { archived: false } }),
    db.order.count(),
    db.user.count(),
    db.order.aggregate({ _sum: { total: true } }),
  ]);

  const recentOrders = await db.order.findMany({
    take: 5,
    orderBy: { createdAt: "desc" },
    include: {
      user: { select: { name: true, email: true } },
    },
  });

  const stats = [
    {
      label: "Total Products",
      value: productCount.toString(),
      icon: Package,
      color: "text-blue-500 bg-blue-500/10",
    },
    {
      label: "Total Orders",
      value: orderCount.toString(),
      icon: ShoppingCart,
      color: "text-emerald-500 bg-emerald-500/10",
    },
    {
      label: "Total Users",
      value: userCount.toString(),
      icon: Users,
      color: "text-purple-500 bg-purple-500/10",
    },
    {
      label: "Total Revenue",
      value: formatPrice(revenue._sum.total || 0),
      icon: DollarSign,
      color: "text-amber-500 bg-amber-500/10",
    },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Overview of your store
      </p>

      {/* Stats */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border bg-card p-6 transition-all hover:shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </span>
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-lg ${stat.color}`}
              >
                <stat.icon className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-3 text-2xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold">Recent Orders</h2>
        <div className="mt-4 rounded-xl border">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b text-left text-xs font-medium text-muted-foreground">
                  <th className="px-4 py-3">Order</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-b last:border-0">
                    <td className="px-4 py-3 text-sm font-medium">
                      #{order.id.slice(-8).toUpperCase()}
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">
                      {order.user.name || order.user.email}
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium bg-muted">
                        {order.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right text-sm font-medium">
                      {formatPrice(order.total)}
                    </td>
                  </tr>
                ))}
                {recentOrders.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-sm text-muted-foreground">
                      No orders yet
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
