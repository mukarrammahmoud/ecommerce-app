import Link from "next/link";
import { ShoppingBag, Heart, User, Search, Menu } from "lucide-react";
import { auth } from "@/lib/auth";
import { getCartCount } from "@/app/actions/cart";
import { MobileNav } from "./mobile-nav";
import { UserMenu } from "./user-menu";

export async function Header() {
  let session = null;
  let cartCount = 0;
  try {
    session = await auth();
    cartCount = await getCartCount();
  } catch {
    // DB unavailable — render header without session data
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 transition-opacity hover:opacity-80"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <span className="text-sm font-bold">V</span>
          </div>
          <span className="text-xl font-bold tracking-tight">VELVET</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex" id="main-nav">
          <Link
            href="/"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Home
          </Link>
          <Link
            href="/products"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Shop
          </Link>
          <Link
            href="/products?category=TOPS"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Tops
          </Link>
          <Link
            href="/products?category=DRESSES"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Dresses
          </Link>
          <Link
            href="/products?category=OUTERWEAR"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Outerwear
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Link
            href="/products"
            className="hidden rounded-full p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground sm:flex"
            id="search-btn"
          >
            <Search className="h-5 w-5" />
          </Link>

          <Link
            href="/favorites"
            className="relative rounded-full p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            id="favorites-btn"
          >
            <Heart className="h-5 w-5" />
          </Link>

          <Link
            href="/cart"
            className="relative rounded-full p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            id="cart-btn"
          >
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>

          {session?.user ? (
            <UserMenu user={session.user} />
          ) : (
            <Link
              href="/login"
              className="hidden rounded-full p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground sm:flex"
              id="login-btn"
            >
              <User className="h-5 w-5" />
            </Link>
          )}

          <MobileNav isLoggedIn={!!session?.user} />
        </div>
      </div>
    </header>
  );
}
