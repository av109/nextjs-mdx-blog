# Reference feature checklist

| Feature | Source in this project |
| --- | --- |
| Rust MDX compiler, file extensions, image hosts, redirects | next.config.js |
| Reference palette, media dark mode, selection, hover only on hover-capable devices | app/globals.css, tailwind.config.js, postcss.config.js. Tailwind 4 uses the PostCSS adapter and native media-aware hover variants. The theme carries over the reference palette. |
| Column, padding, Google Geist Sans/Mono, easter egg and analytics | app/layout.tsx, app/doge.tsx, app/analytics.tsx |
| Homepage logo, nav, mono footer and identity | app/logo.tsx, app/header.tsx, app/footer.tsx, site.config.ts |
| Grouped list, view count, 5-second SWR refresh | app/posts.tsx, app/get-posts.ts, app/posts.json, app/api/posts/route.ts, app/api/view/route.ts, app/redis.ts |
| Post layout and translated routing | app/(post)/layout.tsx, app/(post)/header.tsx, app/(post)/ja/2026/images-and-figures |
| Type, anchors, lists, code, links, quote, callout, caption, figure, divider, tables, footnotes | mdx-components.ts, app/(post)/components, app/(post)/2026/typography-playground, app/(post)/playground |
| Server image sizing, percent suffix, caption and animated GIF | app/(post)/components/image.tsx, app/(post)/2026/images-and-figures, public/images/images-and-figures |
| Tweet cache and theme, video embed | app/(post)/components/tweet.tsx, tweet.css, youtube.tsx; app/(post)/2026/tweets-and-videos |
| Recharts, linked legend and comparison table | app/(post)/2026/charts/chart.tsx, table.tsx, downloads.json |
| Cover gallery, Notion adapter and local fallback | app/(post)/2025/books-i-recommend/books.tsx, notion.ts, books.json |
| Canvas, mount-loaded script and full-width diagram | app/(post)/2025/interactive-demo/canvas.tsx, demo.tsx, demo.css, diagram.tsx, public/pure-ui-demo.js |
| About photo and card | app/about/page.mdx, app/about/opengraph-image/route.tsx |
| Generated home and per-post cards with copied font assets | app/opengraph-image/route.tsx, app/(post)/og/[id]/route.tsx, fonts/init.mjs |
| Escaped Atom and ISO timestamps | app/atom/route.ts |
| Redirects, bot preview metadata and response age header | links.json, app/links/[id]/page.tsx, next.config.js, proxy.tsx |

The original OpenAI legend icon URL returned HTTP 404. The four legend marks are bundled from Simple Icons under public/images/charts, with the reference colors. They add no JavaScript dependency.
