export const dynamic = "force-static";
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://www.bhagvatpipe.com/sitemap.xml",
    host: "https://www.bhagvatpipe.com",
  };
}
