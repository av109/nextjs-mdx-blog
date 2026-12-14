# Field Notes — MDX blog

A Next.js blog for writing articles alongside the code. Start with an example post, change a paragraph and see it update locally. The examples include charts, image galleries and embedded tweets. You can write without setting up Redis.

For site details, edit `site.config.ts`. To change how article elements render, open `mdx-components.ts`. The component playground is a useful place to try a layout before putting it in a post.

## Run it

Use Node 24.12 or newer and pnpm 12.28.0 (the version pinned in package.json). If needed, install the package manager with `npm install --global pnpm@12.28.0`.

```sh
pnpm install
pnpm dev
```

Open http://localhost:3000. Installation copies the Geist TTFs for the social cards. Keep install scripts enabled. The first build uses the network for next/font/google. The downloaded fonts are served by Next.js.

For a production check run `pnpm lint`, `pnpm typecheck`, `pnpm build`, then `pnpm start`. The lockfile pins all dependency versions. The TypeScript 7 compiler provides `tsc`. Microsoft's TypeScript 6 compatibility package supplies the JS compiler API for tooling such as typescript-eslint. The current Next ESLint preset includes plugins whose declared peer ranges still end at ESLint 9. pnpm reports peer warnings on install. Check lint and build when updating.

## Make it yours

Edit **site.config.ts** for your name, handle, social links, description, feed author, footer, About image and social-card text. Replace the example image under public/images. Put your deployed origin in NEXT_PUBLIC_SITE_URL and rebuild when changing it. Edit app/about/page.mdx for your biography and links.

## Add a post

1. Create a folder such as `app/(post)/2026/field-sketch/` and put a `page.mdx` in it.
2. Export metadata at the top. The shared article header supplies the title from the index.

   ```mdx
   export const metadata = {
     title: "Field sketch",
     description: "Notes from an afternoon walk.",
     openGraph: { title: "Field sketch", description: "Notes from an afternoon walk.", images: ["/og/field-sketch"] }
   }

   I drew a small map before the light changed.

   ## At the river [#river]
   ```

3. Add `{"id":"field-sketch","date":"October 14, 2026","title":"Field sketch"}` to the **posts** array in app/posts.json. Keep the array in descending date order, use a unique slug and a valid date matching the folder year. The same index supplies the list, view API, post headers, Atom and OG routes.
4. Keep custom React components, CSS and JSON beside the MDX file. Import a component at the top of the MDX file and write its tag where it should appear. Put served images in `public/images/field-sketch/`.
5. For a translation, use `app/(post)/ja/2026/field-sketch/page.mdx`, give it translated metadata and link to it from the English post. The shared header resolves the final slug and uses the same index entry and counter for both languages.

## Put media and custom components in an article

| Item | MDX example or location |
| --- | --- |
| Tweet | `<Tweet id="20" caption="An early public post." />`. Use the digits after /status/ in an X URL. The server fetches the tweet and caches it in Redis when configured. A remote failure can use the cached copy. |
| Video | `<YouTube id="jNQXAC9IVRw" />`. Use the video ID from the watch or share URL. Playback requires access to YouTube. |
| Chart | Copy the charts post folder. Edit downloads.json, then import `{ Chart }` from `./chart` in the MDX. Insert `<Chart />`. The legend, tooltips and system color scheme are handled inside the chart. The comparison table imports the same data. |
| Still image or GIF | `![Paper fold](/images/images-and-figures/paper.png)`. Dimensions are read on the server. The alt text doubles as a caption. A suffix such as `Paper fold [50%]` scales the intrinsic size. GIFs bypass image optimization. |
| Wide figure | `<Figure wide><Image src="/images/images-and-figures/paper.png" alt="Paper fold [50%]" /></Figure>`. The background extends across the viewport. |
| Books | Edit books.json beside the gallery post to change the eight local sample titles, cover URLs, destinations and votes. The gallery imports `Books`. For remote data, set NOTION_PAGE_ID to a public page containing a collection with Name, URL, Image and Votes. Missing cover images on Amazon /dp/ links use the ASIN. The adapter uses Notion's unofficial endpoint and retries 5xx failures. |
| Interactive demos | See interactive-demo/page.mdx. Canvas mounts an iframe on intersection, Demos loads the public script, and Diagram renders the full-width inline SVG. Include both Demo containers when using the script sample. |
| Notes and formatting | Markdown headings, emphasis, lists, blockquotes and fenced code use mdx-components.ts. Use `## Heading [#id]` and `[jump](#id)`. Write `<Callout emoji="✎">Note</Callout>`, `<Snippet caption="Example">{'1 + 1'}</Snippet>` or `<Caption>Text</Caption>`. |
| Table and footnotes | The typography example imports Table, THead, TBody, TR, TH and TD for styled JSX tables. Insert `<Ref id="1" />` in a paragraph, then `<FootNotes><FootNote id="1">Details.</FootNote></FootNotes>` below. |

## Optional services and Vercel

Copy .env.example to .env.local for local overrides. Site content builds without Redis or Notion.

| Variable | Use |
| --- | --- |
| NEXT_PUBLIC_SITE_URL | Public origin for absolute metadata and feed links. Defaults to http://localhost:3000. Set your production HTTPS origin on Vercel. |
| KV_REST_API_URL | Optional Upstash Redis REST endpoint. |
| KV_REST_API_TOKEN | Optional server-side Upstash REST token with read and write access. Both Redis variables are required for counting. |
| SKIP_VIEWS | Set to 1 to disable Redis. Missing credentials or disabled Redis display zero counts. |
| NOTION_PAGE_ID | Optional public Notion page ID. Empty uses the local books file. After changing the source, rebuild. |

Push the directory to Git, import it into Vercel using the Next.js preset, select Node 24 and set the environment variables. Use `pnpm install --frozen-lockfile` and `pnpm build`. For live views, create an Upstash Redis database, copy its REST URL and token to the two server-side variables and redeploy. The counter stores each post ID in the Redis hash named views. Development skips increments. Public pages use five-minute ISR where marked; SWR refreshes counts every five seconds. Editing local MDX or JSON requires a new deployment. With Notion configured the books page can pick up remote edits on ISR regeneration.

Enable Analytics and Speed Insights in the Vercel project dashboard for those integrations. Each short link in links.json has a destination, title, description and preview image. The special destination $source reads the source URL from site.config.ts. Visit /links/charts in a browser to follow the redirect, or /links/charts?bot=1 to inspect the preview metadata.

See FEATURES.md for the file-by-file checklist.


# Next.js MDX Blog Starter

A small blog starter for people who want to write in Markdown and occasionally put a React component inside a post. It uses the Next.js App Router, TypeScript, and Tailwind CSS.

Each article lives in its own folder. The MDX, components, and data for that article stay together. For example, the [charts post](app/%28post%29/2026/charts/) keeps the article, its Recharts line chart, and the JSON behind it in one place.

## Run it locally

Use Node.js 24.12 or newer and pnpm.

```sh
pnpm install
pnpm dev
```

Open `http://localhost:3000`. You can run the blog without setting up any external services.

## Examples worth opening

| If you want to… | Open this post |
| --- | --- |
| Embed a tweet or YouTube video | [Tweets and videos](app/%28post%29/2026/tweets-and-videos/page.mdx) |
| Add a chart and a comparison table | [Charts](app/%28post%29/2026/charts/) |
| Show captioned pictures, wide figures, or a GIF | [Images and figures](app/%28post%29/2026/images-and-figures/page.mdx) |
| Build a gallery from a local data file | [Books I recommend](app/%28post%29/2025/books-i-recommend/) |
| Run an interactive demo inside an article | [Interactive demo](app/%28post%29/2025/interactive-demo/) |
| Add heading links, code snippets, or footnotes | [Typography playground](app/%28post%29/2026/typography-playground/page.mdx) |

## Make it yours

Start with [site.config.ts](site.config.ts) to change the site name, author details, and social links. To publish a post, create `app/(post)/YEAR/your-slug/page.mdx` and add its title, date, and slug to [app/posts.json](app/posts.json).

The blog includes automatic dark mode, an Atom feed, and generated social preview images. If you want live view counts, connect Upstash Redis using the variables in [.env.example](.env.example).
