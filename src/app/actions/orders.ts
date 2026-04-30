"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { checkoutSchema, updateOrderStatusSchema } from "@/lib/validations";

export async function createOrder(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "You must be logged in to checkout" };
  }

  const rawData = {
    shippingAddress: formData.get("shippingAddress"),
    phone: formData.get("phone"),
  };

  const validated = checkoutSchema.safeParse(rawData);
  if (!validated.success) {
    const errors = validated.error.flatten().fieldErrors;
    const firstError = Object.values(errors).flat()[0] || "Invalid input";
    return { error: firstError };
  }

  // Get cart items
  const cartItems = await db.cartItem.findMany({
    where: { userId: session.user.id },
    include: { product: true },
  });

  if (cartItems.length === 0) {
    return { error: "Your cart is empty" };
  }

  // Calculate total
  const total = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  // Create order with items
  const order = await db.order.create({
    data: {
      userId: session.user.id,
      total,
      shippingAddress: validated.data.shippingAddress,
      phone: validated.data.phone,
      items: {
        create: cartItems.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.product.price,
          size: item.size,
          color: item.color,
        })),
      },
    },
  });

  // Update product stock
  for (const item of cartItems) {
    await db.product.update({
      where: { id: item.productId },
      data: { stock: { decrement: item.quantity } },
    });
  }

  // Clear cart
  await db.cartItem.deleteMany({
    where: { userId: session.user.id },
  });

  revalidatePath("/", "layout");
  return { success: true, orderId: order.id };
}

export async function updateOrderStatus(formData: FormData) {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") {
    return { error: "Unauthorized" };
  }

  const rawData = {
    orderId: formData.get("orderId"),
    status: formData.get("status"),
  };

  const validated = updateOrderStatusSchema.safeParse(rawData);
  if (!validated.success) {
    return { error: "Invalid data" };
  }

  await db.order.update({
    where: { id: validated.data.orderId },
    data: { status: validated.data.status },
  });

  revalidatePath("/admin/orders");
  return { success: true };
}

export async function getOrders() {
  return db.order.findMany({
    include: {
      user: { select: { name: true, email: true } },
      items: { include: { product: true } },
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function getUserOrders() {
  const session = await auth();
  if (!session?.user?.id) return [];

  return db.order.findMany({
    where: { userId: session.user.id },
    include: {
      items: { include: { product: true } },
    },
    orderBy: { createdAt: "desc" },
  });
}
