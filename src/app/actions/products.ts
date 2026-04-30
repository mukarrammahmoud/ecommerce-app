"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { productSchema } from "@/lib/validations";

export async function createProduct(formData: FormData) {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") {
    return { error: "Unauthorized" };
  }

  const rawData = {
    name: formData.get("name"),
    description: formData.get("description"),
    price: Number(formData.get("price")),
    images: JSON.parse((formData.get("images") as string) || "[]"),
    category: formData.get("category"),
    sizes: JSON.parse((formData.get("sizes") as string) || "[]"),
    colors: JSON.parse((formData.get("colors") as string) || "[]"),
    stock: Number(formData.get("stock")),
    featured: formData.get("featured") === "true",
  };

  const validated = productSchema.safeParse(rawData);
  if (!validated.success) {
    const errors = validated.error.flatten().fieldErrors;
    const firstError = Object.values(errors).flat()[0] || "Invalid input";
    return { error: firstError };
  }

  await db.product.create({ data: validated.data });
  revalidatePath("/admin/products");
  revalidatePath("/");
  return { success: true };
}

export async function updateProduct(productId: string, formData: FormData) {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") {
    return { error: "Unauthorized" };
  }

  const rawData = {
    name: formData.get("name"),
    description: formData.get("description"),
    price: Number(formData.get("price")),
    images: JSON.parse((formData.get("images") as string) || "[]"),
    category: formData.get("category"),
    sizes: JSON.parse((formData.get("sizes") as string) || "[]"),
    colors: JSON.parse((formData.get("colors") as string) || "[]"),
    stock: Number(formData.get("stock")),
    featured: formData.get("featured") === "true",
  };

  const validated = productSchema.safeParse(rawData);
  if (!validated.success) {
    const errors = validated.error.flatten().fieldErrors;
    const firstError = Object.values(errors).flat()[0] || "Invalid input";
    return { error: firstError };
  }

  await db.product.update({
    where: { id: productId },
    data: validated.data,
  });

  revalidatePath("/admin/products");
  revalidatePath("/");
  return { success: true };
}

export async function deleteProduct(productId: string) {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") {
    return { error: "Unauthorized" };
  }

  await db.product.update({
    where: { id: productId },
    data: { archived: true },
  });

  revalidatePath("/admin/products");
  revalidatePath("/");
  return { success: true };
}

export async function getProducts(params?: {
  category?: string;
  size?: string;
  featured?: boolean;
  search?: string;
  take?: number;
}) {
  const where: Record<string, unknown> = { archived: false };

  if (params?.category) {
    where.category = params.category;
  }
  if (params?.size) {
    where.sizes = { has: params.size };
  }
  if (params?.featured) {
    where.featured = true;
  }
  if (params?.search) {
    where.OR = [
      { name: { contains: params.search, mode: "insensitive" } },
      { description: { contains: params.search, mode: "insensitive" } },
    ];
  }

  return db.product.findMany({
    where,
    orderBy: { createdAt: "desc" },
    take: params?.take,
  });
}

export async function getProductById(id: string) {
  return db.product.findUnique({ where: { id } });
}

export async function getAllProducts() {
  return db.product.findMany({
    orderBy: { createdAt: "desc" },
  });
}
