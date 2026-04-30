"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import {
  addToCartSchema,
  updateCartItemSchema,
  removeCartItemSchema,
} from "@/lib/validations";

export async function addToCart(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "You must be logged in to add items to cart" };
  }

  const rawData = {
    productId: formData.get("productId"),
    size: formData.get("size"),
    color: formData.get("color"),
    quantity: Number(formData.get("quantity") || 1),
  };

  const validated = addToCartSchema.safeParse(rawData);
  if (!validated.success) {
    return { error: "Invalid product data" };
  }

  const { productId, size, color, quantity } = validated.data;

  // Check if item already in cart
  const existingItem = await db.cartItem.findUnique({
    where: {
      userId_productId_size_color: {
        userId: session.user.id,
        productId,
        size,
        color,
      },
    },
  });

  if (existingItem) {
    await db.cartItem.update({
      where: { id: existingItem.id },
      data: { quantity: existingItem.quantity + quantity },
    });
  } else {
    await db.cartItem.create({
      data: {
        userId: session.user.id,
        productId,
        size,
        color,
        quantity,
      },
    });
  }

  revalidatePath("/", "layout");
  return { success: true };
}

export async function updateCartItem(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "Unauthorized" };
  }

  const rawData = {
    cartItemId: formData.get("cartItemId"),
    quantity: Number(formData.get("quantity")),
  };

  const validated = updateCartItemSchema.safeParse(rawData);
  if (!validated.success) {
    return { error: "Invalid data" };
  }

  await db.cartItem.update({
    where: {
      id: validated.data.cartItemId,
      userId: session.user.id,
    },
    data: { quantity: validated.data.quantity },
  });

  revalidatePath("/", "layout");
  return { success: true };
}

export async function removeFromCart(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "Unauthorized" };
  }

  const rawData = {
    cartItemId: formData.get("cartItemId"),
  };

  const validated = removeCartItemSchema.safeParse(rawData);
  if (!validated.success) {
    return { error: "Invalid data" };
  }

  await db.cartItem.delete({
    where: {
      id: validated.data.cartItemId,
      userId: session.user.id,
    },
  });

  revalidatePath("/", "layout");
  return { success: true };
}

export async function getCartItems() {
  const session = await auth();
  if (!session?.user?.id) return [];

  return db.cartItem.findMany({
    where: { userId: session.user.id },
    include: { product: true },
    orderBy: { createdAt: "desc" },
  });
}

export async function getCartCount() {
  const session = await auth();
  if (!session?.user?.id) return 0;

  const result = await db.cartItem.aggregate({
    where: { userId: session.user.id },
    _sum: { quantity: true },
  });

  return result._sum.quantity || 0;
}
