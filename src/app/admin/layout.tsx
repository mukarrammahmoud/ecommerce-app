import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  LogOut,
  Home,
} from "lucide-react";
import { signOutAction } from "@/app/actions/auth";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") {
    redirect("/");
  }

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r bg-card lg:flex">
        <div className="flex h-16 items-center gap-2 border-b px-6">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <span className="text-sm font-bold">V</span>
          </div>
          <span className="text-lg font-bold">Admin Panel</span>
        </div>

        <nav className="flex-1 space-y-1 p-4">
          {[
            {
              href: "/admin",
              icon: LayoutDashboard,
              label: "Dashboard",
            },
            {
              href: "/admin/products",
              icon: Package,
              label: "Products",
            },
            {
              href: "/admin/orders",
              icon: ShoppingCart,
              label: "Orders",
            },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              id={`admin-nav-${item.label.toLowerCase()}`}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="border-t p-4 space-y-1">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <Home className="h-4 w-4" />
            Back to Store
          </Link>
          <form action={signOutAction}>
            <button
              type="submit"
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </form>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 lg:ml-64">
        {/* Mobile Header */}
        <div className="flex h-16 items-center gap-4 border-b px-4 lg:hidden">
          <Link href="/admin" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <span className="text-sm font-bold">V</span>
            </div>
            <span className="font-bold">Admin</span>
          </Link>

          <div className="ml-auto flex gap-2">
            <Link
              href="/admin"
              className="rounded-lg p-2 text-muted-foreground hover:bg-accent"
            >
              <LayoutDashboard className="h-5 w-5" />
            </Link>
            <Link
              href="/admin/products"
              className="rounded-lg p-2 text-muted-foreground hover:bg-accent"
            >
              <Package className="h-5 w-5" />
            </Link>
            <Link
              href="/admin/orders"
              className="rounded-lg p-2 text-muted-foreground hover:bg-accent"
            >
              <ShoppingCart className="h-5 w-5" />
            </Link>
          </div>
        </div>

        <div className="p-4 sm:p-6 lg:p-8">{children}</div>
      </main>
    </div>
  );
}
