# WordPress Blog Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans for Part B only. Parts A and C are done by the site owner. Do not start Part B until Task 4 passes.

**Goal:** Add a blog at `ehviewer.io/blog`, written in WordPress at `cms.ehviewer.io`.

**Architecture:** WordPress is only the writing panel. The Next.js server fetches posts through WPGraphQL and caches the pages for 5 minutes. Visitors never use the WordPress site directly.

**Tech Stack:** Next.js 16.5, WordPress, WPGraphQL, Tailwind Typography, Namecheap cPanel hosting.

**Spec:** None separate; the design is the Goal and Architecture above.

## Who does what

| Part | Tasks | Who |
|---|---|---|
| A. Set up WordPress | 1-4 | **You** |
| B. Add blog code | 5-7 | Claude |
| C. Go live | 8-9 | **You** |

## Global Constraints

- WordPress must use HTTPS: the main site sends HSTS with `includeSubDomains`.
- Fetch WordPress only from the server: the site's CSP blocks browser requests to other domains.
- Published posts only; no login or secret is used by the website.
- Only new dependency: `@tailwindcss/typography` (dev).

## Review Focus

- Titles with apostrophes or `&` show real characters, not `&#8217;` (Task 5 test).
- An unknown post URL returns 404 (Task 5 test, Task 6 check).
- WordPress being down keeps already cached pages working (Task 5 test, Task 6 check).
- Posts without an excerpt still render (Task 5 test).
- Posts without a featured image still render (Task 6 check).

---

# Part A: Your tasks (WordPress)

### Task 1: Create the subdomain with SSL

- [ ] Log in to Namecheap cPanel and open **Domains → Create A New Domain**.
- [ ] Enter `cms.ehviewer.io` and untick **Share document root**.
- [ ] Set the document root to `/home/<cpanel-user>/cms.ehviewer.io`. Keep it outside the main site's folder.
- [ ] Open **SSL/TLS Status** and run **AutoSSL** for `cms.ehviewer.io` (or use the Namecheap SSL tool if AutoSSL is not offered).
- [ ] **Check:** `https://cms.ehviewer.io` opens with no certificate warning. An empty page or folder listing is fine.

### Task 2: Install WordPress

- [ ] In cPanel, open **Softaculous → WordPress → Install**.
- [ ] Choose protocol `https://`, domain `cms.ehviewer.io`, and leave the directory **empty**.
- [ ] Set a username other than `admin` and a strong, unique password. Save them in a password manager.
- [ ] **Check:** you can log in at `https://cms.ehviewer.io/wp-admin`.

### Task 3: Configure WordPress and GraphQL

- [ ] **Settings → Permalinks:** choose **Post name** and save. `/graphql` does not work with "Plain".
- [ ] **Settings → Reading:** tick **Discourage search engines** and save.
- [ ] **Settings → General:** confirm both addresses are `https://cms.ehviewer.io`. Do not change them to the main domain.
- [ ] **Plugins → Add New:** search **WPGraphQL**, install and activate it.
- [ ] In the GraphQL settings, leave public introspection and debug mode off.
- [ ] Turn on automatic updates for WordPress and plugins, and install a two-factor login plugin.

### Task 4: Publish a test post and check the API

- [ ] Delete the default "Hello world!" post.
- [ ] Publish a post with a title, slug, excerpt and featured image. Give the image alt text.
- [ ] Run this in your terminal:

```bash
curl https://cms.ehviewer.io/graphql \
  -H 'Content-Type: application/json' \
  -d '{"query":"{ posts { nodes { title slug } } }"}'
```

- [ ] **Check:** the reply is JSON containing your post's title and slug.
- [ ] Add this line to the project's `.env` file:

```
WORDPRESS_API_URL=https://cms.ehviewer.io/graphql
```

- [ ] Tell Claude: **"Part A is done, do Part B."**

If the check fails:

| Result | Fix |
|---|---|
| 404 | Save the permalinks again, and confirm WPGraphQL is active |
| HTML instead of JSON | Check that the URL ends in `/graphql` |
| 403 | A security plugin or the host firewall is blocking it; allow `/graphql` |
| Certificate error | Repeat the SSL step in Task 1 |

---

# Part B: Claude's tasks (code)

The code below passed its tests, a production build and page checks in a scratch copy with a mock GraphQL server. It has not run against real WordPress yet.

### Task 5: WordPress client

**Files:** Create `lib/wp.ts`, `lib/wp.test.mjs`

**Interfaces:** Produces `Post`, `getPosts(): Promise<Post[]>`, `getPost(slug: string): Promise<Post | undefined>`, `toText(html: string | null): string`.

- [ ] **Step 1:** Create `lib/wp.test.mjs`:

```js
import test from "node:test";
import assert from "node:assert/strict";
import { getPost, getPosts, toText } from "./wp.ts";

process.env.WORDPRESS_API_URL = "https://cms.test/graphql";
const reply = (body, status = 200) => {
  globalThis.fetch = async () => new Response(JSON.stringify(body), { status });
};

test("toText strips tags and decodes entities once", () => {
  assert.equal(toText("<p>It&#8217;s A &amp; B &hellip;</p>\n"), "It’s A & B …");
  assert.equal(toText("&amp;lt;"), "&lt;");
  assert.equal(toText(null), "");
});

test("unknown slug returns undefined", async () => {
  reply({ data: { posts: { nodes: [] } } });
  assert.equal(await getPost("nope"), undefined);
});

test("HTTP and GraphQL errors throw", async () => {
  reply({}, 500);
  await assert.rejects(getPosts(), /WordPress returned 500/);
  reply({ errors: [{ message: "bad query" }] });
  await assert.rejects(getPosts(), /bad query/);
});
```

- [ ] **Step 2:** Run `node --test lib/wp.test.mjs`. Expected: FAIL, `wp.ts` not found.
- [ ] **Step 3:** Create `lib/wp.ts`:

```ts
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
```

- [ ] **Step 4:** Run `node --test lib/wp.test.mjs`. Expected: 3 pass. A module type warning is harmless.
- [ ] **Step 5:** Commit: `feat: add WordPress GraphQL client`

### Task 6: Blog pages

**Files:** Create `app/blog/page.tsx`, `app/blog/[slug]/page.tsx`. Modify `app/globals.css`, `package.json`, `package-lock.json`.

**Interfaces:** Consumes everything Task 5 produces.

- [ ] **Step 1:** Run `npm i -D @tailwindcss/typography`, then add below the import in `app/globals.css`:

```css
@plugin "@tailwindcss/typography";
```

- [ ] **Step 2:** Create `app/blog/page.tsx`:

```tsx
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
      <main className="mx-auto max-w-6xl px-6 pt-36 pb-20">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Blog</h1>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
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
```

- [ ] **Step 3:** Create `app/blog/[slug]/page.tsx`:

```tsx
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
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-3xl px-6 pt-36 pb-20">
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
```

- [ ] **Step 4:** Run `npm run build && npm start`. Check that `/blog` and the test post return 200, `/blog/nope` returns 404, and a post without a featured image renders.
- [ ] **Step 5:** Restart with `WORDPRESS_API_URL=http://localhost:1 npm start`. Pages already built or visited must still return 200.
- [ ] **Step 6:** Commit: `feat: add blog pages`

### Task 7: Navigation and sitemap

**Files:** Modify `components/Navbar.tsx`, `app/sitemap.ts`

**Interfaces:** Consumes `getPosts()`.

- [ ] **Step 1:** In `components/Navbar.tsx`, add `{ label: "Blog", href: "/blog" }` before FAQ. Change `max-h-[280px]` to `max-h-[340px]` so the mobile menu fits five links.
- [ ] **Step 2:** Replace `app/sitemap.ts` with:

```ts
import type { MetadataRoute } from "next";
import { getPosts } from "../lib/wp";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://ehviewer.io";
  const posts = await getPosts();
  return [
    { url: base, lastModified: "2026-06-07" },
    { url: `${base}/download`, lastModified: "2025-12-17" },
    { url: `${base}/about`, lastModified: "2026-06-07" },
    { url: `${base}/faq`, lastModified: "2026-06-06" },
    { url: `${base}/contact`, lastModified: "2026-06-06" },
    { url: `${base}/privacy-policy`, lastModified: "2026-06-06" },
    { url: `${base}/terms`, lastModified: "2026-06-09" },
    { url: `${base}/dmca`, lastModified: "2026-06-09" },
    { url: `${base}/blog` },
    ...posts.map((p) => ({
      url: `${base}/blog/${p.slug}`,
      lastModified: `${p.modifiedGmt}Z`,
    })),
  ];
}
```

- [ ] **Step 3:** Run `npm run build && npm run lint`. Then check that `/sitemap.xml` lists the test post and the mobile menu shows the whole download button.
- [ ] **Step 4:** Commit: `feat: link blog in navigation and sitemap`

---

# Part C: Your tasks (go live)

### Task 8: Deploy

- [ ] In cPanel, open **Setup Node.js App**, choose the ehviewer.io app, and add the environment variable `WORDPRESS_API_URL` = `https://cms.ehviewer.io/graphql`.
- [ ] Deploy the new build the way you normally do. WordPress must be online while the site builds.
- [ ] Restart the Node.js app.
- [ ] **Check:** `https://ehviewer.io/blog` shows the test post, the post opens, and its image loads.
- [ ] **Check:** `https://ehviewer.io/sitemap.xml` lists the post.
- [ ] Edit the test post's title, wait 5 minutes, and load the page twice. The second load should show the new title.

### Task 9: Send WordPress visitors to the real blog

Do this only after Task 8 works, because it redirects visitors to `/blog`.

- [ ] In cPanel **File Manager**, open `cms.ehviewer.io/wp-content` and create a folder named `mu-plugins`.
- [ ] Inside it, create `headless.php` containing:

```php
<?php
add_action('template_redirect', function () {
    if (is_user_logged_in() || is_robots()) return;
    $path = is_singular('post')
        ? '/blog/' . get_post_field('post_name', get_queried_object_id())
        : '/blog';
    wp_redirect('https://ehviewer.io' . $path, 301);
    exit;
}, 0);
```

- [ ] **Check:** in a private window, `https://cms.ehviewer.io` redirects to `https://ehviewer.io/blog`.
- [ ] **Check:** `/wp-admin` still works, and the `curl` from Task 4 still returns JSON. If WordPress breaks, delete `headless.php`.
- [ ] In Google Search Console, resubmit `https://ehviewer.io/sitemap.xml`.

---

# Publishing a post (every time)

- [ ] Write the post with a title, short slug, excerpt and featured image with alt text.
- [ ] Use `https://ehviewer.io/blog/...` for links to other posts, never `cms.ehviewer.io`.
- [ ] Publish. It appears after about 5 minutes and a page visit or two; no redeploy is needed.

# Not included

- **Video embeds:** the site's CSP blocks YouTube until a `frame-src` rule is added.
- **Categories, search, comments, and more than 100 posts in the list:** add when needed.
- **Existing issue:** the CSP also blocks Google Tag Manager on the live site. This is a separate fix.
