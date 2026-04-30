import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <span className="text-sm font-bold">V</span>
              </div>
              <span className="text-xl font-bold tracking-tight">VELVET</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Premium clothing for the modern wardrobe. Curated styles that
              blend comfort with sophistication.
            </p>
          </div>

          {/* Shop */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              Shop
            </h3>
            <ul className="space-y-2">
              {[
                { href: "/products?category=TOPS", label: "Tops" },
                { href: "/products?category=BOTTOMS", label: "Bottoms" },
                { href: "/products?category=DRESSES", label: "Dresses" },
                { href: "/products?category=OUTERWEAR", label: "Outerwear" },
                { href: "/products?category=ACTIVEWEAR", label: "Activewear" },
                {
                  href: "/products?category=ACCESSORIES",
                  label: "Accessories",
                },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              Help
            </h3>
            <ul className="space-y-2">
              {[
                "Shipping & Returns",
                "Size Guide",
                "Contact Us",
                "FAQ",
              ].map((label) => (
                <li key={label}>
                  <span className="text-sm text-muted-foreground transition-colors hover:text-foreground cursor-pointer">
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              Stay Updated
            </h3>
            <p className="text-sm text-muted-foreground">
              Subscribe to get special offers and new arrivals.
            </p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="h-10 flex-1 rounded-lg border bg-transparent px-3 text-sm outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
              />
              <button
                type="submit"
                className="h-10 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 border-t pt-8">
          <p className="text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} VELVET. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
