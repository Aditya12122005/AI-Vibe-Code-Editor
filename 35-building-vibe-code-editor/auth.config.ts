import type { NextAuthOptions } from "next-auth";

// This config is imported by middleware and must not include Node-only modules
// (e.g., Prisma). Keep it minimal and stable for the Edge runtime.

const authConfig: Partial<NextAuthOptions> = {
  pages: {
    signIn: "/auth/sign-in",
  },
  session: { strategy: "jwt" },
  secret: process.env.AUTH_SECRET,
};

export default authConfig;
