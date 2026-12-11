import { createFileRoute } from "@tanstack/react-router";
import { auth } from "@/lib/auth/server";

/**
 * Better Auth catch-all. Sign-in, session, and the OAuth callback all live
 * under `/api/auth/*`. The callback the identity provider calls is
 * `/api/auth/oauth2/callback/<providerId>`; `oauthCallbackCompat` in
 * `server.ts` rewrites that onto `/api/auth/callback/<providerId>` before
 * Better Auth routes it.
 */
export const Route = createFileRoute("/api/auth/$")({
  server: {
    handlers: {
      GET: ({ request }) => auth.handler(request),
      POST: ({ request }) => auth.handler(request),
    },
  },
});
