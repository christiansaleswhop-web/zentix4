import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4" style={{ background: "var(--background)" }}>
      <div className="max-w-md text-center">
        <h1 className="text-hero" style={{ fontSize: "clamp(72px, 12vw, 160px)" }}>404</h1>
        <h2 className="text-h3 mt-4">This page is off-grid.</h2>
        <p className="mt-2 text-secondary text-body">The page you're looking for doesn't exist.</p>
        <div className="mt-6">
          <Link to="/" className="btn-primary">Return home</Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Zentix — Digital Spaces for Discerning Brands" },
      { name: "description", content: "Zentix is a creative agency crafting premium websites, e-commerce platforms, and immersive brand experiences for discerning clients worldwide." },
      { name: "author", content: "Zentix" },
      { property: "og:title", content: "Zentix — Digital Spaces for Discerning Brands" },
      { property: "og:description", content: "A creative agency for premium digital experiences." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <>
      <Nav />
      <main className="page-enter">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
