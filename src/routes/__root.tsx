import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import appCss from "../styles.css?url";

const APP_NAME =  "Hridul M Anilkumar | Software Developer in Kasaragod, Kerala";
const DESCRIPTION =
  "Hridul M Anilkumar is a Software Developer from Kasaragod, Kerala, specializing in Full Stack Development, Next.js, React, Python, Django, FastAPI, and AI-powered applications. Explore software projects, web applications, and technical expertise.";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: APP_NAME },
      { name: "description", content: DESCRIPTION },
      { name: "theme-color", content: "#070b14" },
      { name: "color-scheme", content: "dark" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "author", content: "Hridul M Anilkumar" },
      { name: "keywords", content:  "Hridul M Anilkumar, Software Developer Kasaragod, Hridul, Hridul Kanhangad, Software Kanhangad, Software Developer Kerala, Full Stack Developer Kasaragod, Full Stack Developer Kerala, Web Developer Kerala, Web Developer Kasaragod, Software Engineer Kerala, AI Developer Kerala, Next.js Developer Kerala, React Developer Kerala, Python Developer Kerala, Django Developer Kerala, FastAPI Developer Kerala, Frontend Developer Kerala, Backend Developer Kerala, AI Engineer Kasaragod, UI/UX portfolio" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: APP_NAME },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:site_name", content: "Hridul M Anilkumar Portfolio" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:url", content: "https://hridul-m-anilkumar.vercel.app/" },
      { property: "og:image", content: "https://hridul-m-anilkumar.vercel.app/Hridul.jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Hridul M Anilkumar" },
      // Twitter
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: APP_NAME },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: "https://hridul-m-anilkumar.vercel.app/Hridul.jpeg" },
    ],
    links: [
      // { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "icon", type: "image/jpeg", href: "/Hridul.jpeg" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,500&family=Outfit:wght@400;500;600&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      // { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
      { rel: "apple-touch-icon", href: "/Hridul.jpeg" },
    ],

    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Hridul M Anilkumar",
          alternateName: "Hridul Portfolio",
          url: "https://hridul-m-anilkumar.vercel.app/",
        }),
      },
    ],

  }),
  component: () => (
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <head>
      <meta name="google-site-verification" content="YK9raLj_eFlLoL2pHzhKcYYUH0Ac0EKUD-8INnj8l3k" />
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
