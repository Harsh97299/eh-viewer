import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import { getPost, toText } from "../../../lib/wp";

export const revalidate = 300;

// Empty list: each post is generated on first visit, then cached.
export const generateStaticParams = async () => [];

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  const title = toText(post.title);
  const description = toText(post.excerpt);
  const url = `https://ehviewer.io/blog/${post.slug}`;
  const image = post.featuredImage?.node.sourceUrl;
  const images = image ? [image] : undefined;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", title, description, url, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function PostPage({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  const org = { "@type": "Organization", "@id": "https://ehviewer.io/#organization", name: "EhViewer", url: "https://ehviewer.io" };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: toText(post.title),
    description: toText(post.excerpt),
    image: post.featuredImage?.node.sourceUrl,
    datePublished: `${post.dateGmt}Z`,
    dateModified: `${post.modifiedGmt}Z`,
    mainEntityOfPage: `https://ehviewer.io/blog/${post.slug}`,
    author: org,
    publisher: org,
  };
  return (
    <>
      <script
        type="application/ld+json"
        // Escape "<" so post text can't close the script tag
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main className="mx-auto max-w-3xl px-6 pt-28 pb-16">
        {post.featuredImage && (
          <img
            src={post.featuredImage.node.sourceUrl}
            alt={post.featuredImage.node.altText}
            fetchPriority="high"
            className="mb-10 aspect-video w-full rounded-2xl object-cover"
          />
        )}
        <h1 className="text-4xl font-bold tracking-tight">{toText(post.title)}</h1>
        <time dateTime={`${post.dateGmt}Z`} className="mt-4 block text-sm text-text-muted">
          {new Date(`${post.dateGmt}Z`).toLocaleDateString("en-US", {
            dateStyle: "long",
            timeZone: "UTC",
          })}
        </time>
        {/* Trusted HTML: only your own WordPress authors can write it */}
        <article
          className="prose mt-10 max-w-none"
          dangerouslySetInnerHTML={{ __html: post.content ?? "" }}
        />
      </main>
      <Footer />
    </>
  );
}
