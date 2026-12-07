import { getCollection, type CollectionEntry } from "astro:content";

export async function getSortedToolPosts(): Promise<CollectionEntry<"tools">[]> {
  const toolPosts = await getCollection("tools");
  return [...toolPosts].sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
