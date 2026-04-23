// Middleware is intentionally kept empty to remove required authentication.
// This allows all routes to be accessible without sign-in.

export default function middleware(req: Request) {
  return null;
}

export const config = {
  matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
};
