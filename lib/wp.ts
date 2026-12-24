import { cache } from "react";

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  dateGmt: string;
  modifiedGmt: string;
  content?: string;
  featuredImage: { node: { sourceUrl: string; altText: string } } | null;
}

const FIELDS = `slug title excerpt dateGmt modifiedGmt
  featuredImage { node { sourceUrl altText } }`;

// Throws on failure so ISR keeps serving the last good page.
async function query(q: string, variables = {}): Promise<Post[]> {
  const res = await fetch(process.env.WORDPRESS_API_URL!, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: q, variables }),
  });
  if (!res.ok) throw new Error(`WordPress returned ${res.status}`);
  const { data, errors } = await res.json();
  if (errors) throw new Error(errors[0].message);
  return data.posts.nodes;
}

// ponytail: newest 100 posts only, add cursor pagination beyond that
export const getPosts = () =>
  query(`{ posts(first: 100) { nodes { ${FIELDS} } } }`);

export const getPost = cache(async (slug: string): Promise<Post | undefined> => {
  const posts = await query(
    `query($slug: String!) {
      posts(first: 1, where: { name: $slug }) { nodes { ${FIELDS} content } }
    }`,
    { slug },
  );
  return posts[0];
});

// WordPress returns titles and excerpts as HTML; convert to plain text.
export const toText = (html: string | null) =>
  (html ?? "")
    .replace(/<[^>]*>/g, "")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&nbsp;/g, " ")
    .replace(/&hellip;/g, "…")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .trim();
