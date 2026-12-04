export const dynamic = "force-static";
import { blogs } from "@/data/blogs";

const BASE_URL = "https://www.bhagvatpipe.com";

// Main pages, in the order we want Google to treat as most important.
const mainPages = [
  { path: "", changeFrequency: "weekly", priority: 1.0 },
  { path: "/aboutus", changeFrequency: "monthly", priority: 0.9 },
  { path: "/products", changeFrequency: "weekly", priority: 0.9 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.8 },
  { path: "/vision", changeFrequency: "yearly", priority: 0.7 },
  { path: "/mission", changeFrequency: "yearly", priority: 0.7 },
  { path: "/contact", changeFrequency: "yearly", priority: 0.8 },
];

const productPages = [
  "cpvc-plumbing-pipe",
  "cpvc-plain-fittings",
  "cpvc-brass-fittings",
  "swr-ring-fittings",
  "swr-self-fittings",
];

function parseDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? new Date() : date;
}

export default function sitemap() {
  const now = new Date();

  const main = mainPages.map(({ path, changeFrequency, priority }) => ({
    url: `${BASE_URL}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));

  const products = productPages.map((slug) => ({
    url: `${BASE_URL}/products/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const blogPosts = blogs.map((blog) => ({
    url: `${BASE_URL}/blog/${blog.slug}`,
    lastModified: parseDate(blog.date),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...main, ...products, ...blogPosts];
}
