import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Seeding database...");

  // Create admin user
  const adminPassword = await bcrypt.hash("Admin123!", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@velvet.com" },
    update: {},
    create: {
      name: "Admin",
      email: "admin@velvet.com",
      password: adminPassword,
      role: "ADMIN",
    },
  });
  console.log(`✅ Admin user: ${admin.email} (password: Admin123!)`);

  // Create demo user
  const userPassword = await bcrypt.hash("User1234!", 12);
  const user = await prisma.user.upsert({
    where: { email: "user@velvet.com" },
    update: {},
    create: {
      name: "Jane Doe",
      email: "user@velvet.com",
      password: userPassword,
      role: "USER",
    },
  });
  console.log(`✅ Demo user: ${user.email} (password: User1234!)`);

  // Seed products
  const products = [
    {
      name: "Classic Crew Neck Tee",
      description: "A timeless crew neck t-shirt crafted from premium organic cotton. Features a relaxed fit and ribbed collar that retains its shape wash after wash. Perfect for everyday wear.",
      price: 34.99,
      images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80"],
      category: "TOPS" as const,
      sizes: ["XS" as const, "S" as const, "M" as const, "L" as const, "XL" as const],
      colors: ["White", "Black", "Navy"],
      stock: 120,
      featured: true,
    },
    {
      name: "Slim Fit Chino Pants",
      description: "Tailored slim-fit chinos made from stretch cotton twill. Features a modern cut with a slight taper for a clean silhouette. Versatile enough for both casual and smart-casual looks.",
      price: 69.99,
      images: ["https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80"],
      category: "BOTTOMS" as const,
      sizes: ["S" as const, "M" as const, "L" as const, "XL" as const],
      colors: ["Khaki", "Charcoal", "Olive"],
      stock: 85,
      featured: true,
    },
    {
      name: "Floral Midi Dress",
      description: "An elegant midi dress with a delicate floral print. Features a flattering A-line silhouette, adjustable waist tie, and flowy skirt that moves beautifully. Ideal for brunches and special occasions.",
      price: 89.99,
      images: ["https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80"],
      category: "DRESSES" as const,
      sizes: ["XS" as const, "S" as const, "M" as const, "L" as const],
      colors: ["Blush", "Sage"],
      stock: 45,
      featured: true,
    },
    {
      name: "Wool Blend Overcoat",
      description: "A luxurious wool-blend overcoat designed for the modern wardrobe. Features a clean lapel, single-breasted closure, and satin-lined interior. Keeps you warm while looking sophisticated.",
      price: 199.99,
      images: ["https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=80"],
      category: "OUTERWEAR" as const,
      sizes: ["S" as const, "M" as const, "L" as const, "XL" as const, "XXL" as const],
      colors: ["Camel", "Black", "Charcoal"],
      stock: 30,
      featured: true,
    },
    {
      name: "Performance Leggings",
      description: "High-performance leggings engineered for movement. Made from moisture-wicking fabric with four-way stretch and a high waistband for maximum support during any workout.",
      price: 54.99,
      images: ["https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800&q=80"],
      category: "ACTIVEWEAR" as const,
      sizes: ["XS" as const, "S" as const, "M" as const, "L" as const],
      colors: ["Black", "Deep Teal", "Burgundy"],
      stock: 95,
      featured: true,
    },
    {
      name: "Leather Crossbody Bag",
      description: "A sleek crossbody bag crafted from genuine leather. Features an adjustable strap, multiple compartments, and polished hardware. The perfect everyday companion.",
      price: 129.99,
      images: ["https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80"],
      category: "ACCESSORIES" as const,
      sizes: ["M" as const],
      colors: ["Tan", "Black"],
      stock: 40,
      featured: true,
    },
    {
      name: "Oversized Hoodie",
      description: "Cozy oversized hoodie made from heavyweight French terry cotton. Features a kangaroo pocket, adjustable drawstring hood, and ribbed cuffs for the ultimate relaxed look.",
      price: 59.99,
      images: ["https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80"],
      category: "TOPS" as const,
      sizes: ["S" as const, "M" as const, "L" as const, "XL" as const, "XXL" as const],
      colors: ["Heather Grey", "Black", "Forest Green"],
      stock: 110,
      featured: true,
    },
    {
      name: "Wrap Maxi Dress",
      description: "A stunning wrap maxi dress with a plunging neckline and dramatic silhouette. Made from flowing viscose fabric that drapes beautifully. Turn heads at any event.",
      price: 119.99,
      images: ["https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&q=80"],
      category: "DRESSES" as const,
      sizes: ["XS" as const, "S" as const, "M" as const, "L" as const],
      colors: ["Emerald", "Midnight Blue"],
      stock: 35,
      featured: true,
    },
    {
      name: "High-Rise Wide Leg Jeans",
      description: "Vintage-inspired wide leg jeans with a high-rise waist. Features a classic five-pocket design and comfortable stretch denim that moves with you all day.",
      price: 79.99,
      images: ["https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80"],
      category: "BOTTOMS" as const,
      sizes: ["XS" as const, "S" as const, "M" as const, "L" as const, "XL" as const],
      colors: ["Light Wash", "Dark Indigo"],
      stock: 65,
      featured: false,
    },
    {
      name: "Puffer Vest",
      description: "Lightweight quilted puffer vest with a water-resistant shell. Perfect for layering during transitional weather. Features zip pockets and a packable design.",
      price: 84.99,
      images: ["https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=800&q=80"],
      category: "OUTERWEAR" as const,
      sizes: ["S" as const, "M" as const, "L" as const, "XL" as const],
      colors: ["Navy", "Olive", "Black"],
      stock: 55,
      featured: false,
    },
  ];

  for (const product of products) {
    await prisma.product.create({ data: product });
  }

  console.log(`✅ Seeded ${products.length} products`);
  console.log("🎉 Seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
