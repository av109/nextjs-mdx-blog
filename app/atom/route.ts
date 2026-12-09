import { getPosts } from "@/app/get-posts";
import { site } from "@/site.config";
const escape = (s: string) =>
  s.replace(
    /[&<>"']/g,
    c =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&apos;",
      })[c]!,
  );
export const revalidate = 300;
export const dynamic = "force-static";
export async function GET() {
  const posts = await getPosts();
  const home = escape(site.url);
  const entries = posts.slice(0, 100).map(p => {
    const date = new Date(p.date);
    const iso = date.toISOString();
    const href =
      home + "/" + date.getUTCFullYear() + "/" + encodeURIComponent(p.id);
    return `<entry><id>${href}</id><title>${escape(p.title)}</title><link href="${href}"/><updated>${iso}</updated></entry>`;
  });
  const updated = new Date(
    Math.max(0, ...posts.map(p => Date.parse(p.date))),
  ).toISOString();
  return new Response(
    `<?xml version="1.0" encoding="utf-8"?><feed xmlns="http://www.w3.org/2005/Atom"><id>${home}/</id><title>${escape(site.name)}</title><subtitle>${escape(site.description)}</subtitle><link rel="self" href="${home}/atom"/><link href="${home}/"/><updated>${updated}</updated><author><name>${escape(site.feedAuthor.name)}</name><email>${escape(site.feedAuthor.email)}</email></author>${entries.join("")}</feed>`,
    { headers: { "Content-Type": "application/atom+xml; charset=utf-8" } },
  );
}
