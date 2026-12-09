import { site } from "@/site.config";
import links from "@/links.json";
import { headers } from "next/headers";
import { redirect, notFound } from "next/navigation";

export default async function Link(props: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ bot?: string }>;
}) {
  const searchParams = await props.searchParams;
  const params = await props.params;
  const link = Object.hasOwn(links, params.id)
    ? links[params.id as keyof typeof links]
    : null;

  if (link == null) {
    return notFound();
  }

  if (
    searchParams.bot ||
    /bot/i.test((await headers()).get("user-agent") as string)
  ) {
    return <></>;
  } else {
    redirect(link.link === "$source" ? site.social.source : link.link);
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!Object.hasOwn(links, id)) notFound();
  const item = links[id as keyof typeof links];
  return {
    title: item.title,
    description: item.description,
    openGraph: {
      title: item.title,
      description: item.description,
      siteName: site.name,
      images: [item.image],
    },
    twitter: {
      card: "summary_large_image" as const,
      site: site.handle,
      images: [item.image],
    },
  };
}
