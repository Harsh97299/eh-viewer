import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { getPosts, toText } from "../../lib/wp";

export const revalidate = 300;

export const metadata = {
  title: "Blog",
  description: "EhViewer news, guides and tips.",
  alternates: { canonical: "https://ehviewer.io/blog" },
};

export default async function BlogPage() {
  const posts = await getPosts();
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 pt-28 pb-16">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Blog</h1>
        <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="overflow-hidden rounded-2xl border border-border hover:shadow-lg transition-shadow"
            >
              {p.featuredImage && (
                <img
                  src={p.featuredImage.node.sourceUrl}
                  alt={p.featuredImage.node.altText}
                  loading="lazy"
                  className="aspect-video w-full object-cover"
                />
              )}
              <div className="p-6">
                <h2 className="text-lg font-semibold">{toText(p.title)}</h2>
                <p className="mt-2 text-sm text-text-muted line-clamp-3">
                  {toText(p.excerpt)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
