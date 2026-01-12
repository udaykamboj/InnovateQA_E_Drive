import siteMetadata from "@/data/siteMetadata";

function urlEntry(url: string, lastmod?: string) {
  return `  <url>
    <loc>${url}</loc>
    ${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}
  </url>`;
}

export async function GET() {
  const base = siteMetadata.siteUrl.replace(/\/$/, "");
  const lastmod = new Date().toISOString();

  // Always include the homepage
  const urls = ["/"].concat((siteMetadata.footerLinks || []).map((l: any) => l.href));

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
    .map((p) => urlEntry(`${base}${p}`, lastmod))
    .join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
