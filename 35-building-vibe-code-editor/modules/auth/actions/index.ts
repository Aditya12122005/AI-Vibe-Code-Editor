"use server";

import { auth } from "@/auth";

import { db } from "@/lib/db";

export const getUserById = async (id: string) => {
  try {
    const user = await db.user.findUnique({
      where: { id },
      include: {
        accounts: true,
      },
    });
    return user;
  } catch (error) {
    console.log(error);
    return null;
  }
};

export const getAccountByUserId = async (userId: string) => {
  try {
    const account = await db.account.findFirst({
      where: {
        userId,
      },
    });

    return account;
  } catch (error) {
    console.log(error);
    return null;
  }
};

const GUEST_EMAIL = "guest@local";

export const currentUser = async () => {
  const session = await auth();
  if (session?.user?.email) {
    const email = String(session.user.email).toLowerCase();
    const existingUser = await db.user.findUnique({ where: { email } });
    if (existingUser) return existingUser;
  }

  // Fall back to a guest user so the app works without requiring sign-in.
  let guest = await db.user.findUnique({ where: { email: GUEST_EMAIL } });
  if (!guest) {
    guest = await db.user.create({
      data: {
        email: GUEST_EMAIL,
        name: "Guest",
      },
    });
  }

  return guest;
};
