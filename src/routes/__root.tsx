import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import appCss from "../styles.css?url";

const FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Archivo+Black&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: "8BALL  -  8ball.grok.me" },
      {
        name: "description",
        content:
          "Shake the Magic 8-Ball. Get classic answers, permission slips, dares, and affirmations. Zero judgment.",
      },
      { name: "theme-color", content: "#060912" },
      { property: "og:title", content: "8BALL  -  8ball.grok.me" },
      {
        property: "og:description",
        content: "Ask a question. Shake the ball. Blame the triangle  -  not yourself.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://8ball.grok.me/" },
      { property: "og:site_name", content: "8BALL" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "8BALL  -  8ball.grok.me" },
      {
        name: "twitter:description",
        content: "Ask a question. Shake the ball. Blame the triangle  -  not yourself.",
      },
    ],
    links: [
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "canonical", href: "https://8ball.grok.me/" },
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: FONT_HREF },
    ],
  }),
  component: RootDocument,
});

function RootDocument() {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  );
}
