import { getCollection, type CollectionEntry } from "astro:content";

export async function getSortedMathPosts(): Promise<CollectionEntry<"math">[]> {
  const mathPosts = await getCollection("math");
  return [...mathPosts].sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
