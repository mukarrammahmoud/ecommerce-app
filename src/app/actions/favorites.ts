"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function toggleFavorite(productId: string) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "You must be logged in to add favorites" };
  }

  const existingFavorite = await db.favorite.findUnique({
    where: {
      userId_productId: {
        userId: session.user.id,
        productId,
      },
    },
  });

  if (existingFavorite) {
    await db.favorite.delete({
      where: { id: existingFavorite.id },
    });
  } else {
    await db.favorite.create({
      data: {
        userId: session.user.id,
        productId,
      },
    });
  }

  revalidatePath("/", "layout");
  return { success: true, isFavorited: !existingFavorite };
}

export async function getFavorites() {
  const session = await auth();
  if (!session?.user?.id) return [];

  return db.favorite.findMany({
    where: { userId: session.user.id },
    include: { product: true },
    orderBy: { createdAt: "desc" },
  });
}

export async function getUserFavoriteIds() {
  const session = await auth();
  if (!session?.user?.id) return [];

  const favorites = await db.favorite.findMany({
    where: { userId: session.user.id },
    select: { productId: true },
  });

  return favorites.map((f) => f.productId);
}
