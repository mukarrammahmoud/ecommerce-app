"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

interface MobileNavProps {
  isLoggedIn: boolean;
}

export function MobileNav({ isLoggedIn }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground md:hidden"
        onClick={() => setIsOpen(true)}
        id="mobile-menu-btn"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
            onKeyDown={(e) => e.key === "Escape" && setIsOpen(false)}
          />

          {/* Drawer */}
          <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-background shadow-2xl">
            <div className="flex h-16 items-center justify-between border-b px-6">
              <span className="text-lg font-semibold">Menu</span>
              <button
                type="button"
                className="rounded-full p-2 text-muted-foreground hover:bg-accent hover:text-foreground"
                onClick={() => setIsOpen(false)}
                id="close-mobile-menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-1 p-4">
              {[
                { href: "/", label: "Home" },
                { href: "/products", label: "Shop All" },
                { href: "/products?category=TOPS", label: "Tops" },
                { href: "/products?category=BOTTOMS", label: "Bottoms" },
                { href: "/products?category=DRESSES", label: "Dresses" },
                { href: "/products?category=OUTERWEAR", label: "Outerwear" },
                { href: "/products?category=ACTIVEWEAR", label: "Activewear" },
                {
                  href: "/products?category=ACCESSORIES",
                  label: "Accessories",
                },
                { href: "/favorites", label: "Favorites" },
                { href: "/cart", label: "Cart" },
              ].map((link) => (
                <Link
                  key={link.href + link.label}
                  href={link.href}
                  className="rounded-lg px-4 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}

              <div className="my-2 border-t" />

              {isLoggedIn ? (
                <Link
                  href="/api/auth/signout"
                  className="rounded-lg px-4 py-3 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10"
                  onClick={() => setIsOpen(false)}
                >
                  Sign Out
                </Link>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="rounded-lg px-4 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                    onClick={() => setIsOpen(false)}
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/register"
                    className="rounded-lg bg-primary px-4 py-3 text-center text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                    onClick={() => setIsOpen(false)}
                  >
                    Create Account
                  </Link>
                </>
              )}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
