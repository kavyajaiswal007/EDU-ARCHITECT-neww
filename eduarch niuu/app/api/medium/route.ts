export async function GET() {
  const url =
    "https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@harshjaiswal2001";

  try {
    const response = await fetch(url, {
      next: { revalidate: 3600 }
    });

    if (!response.ok) {
      return Response.json([]);
    }

    const data = await response.json();
    const items = Array.isArray(data.items) ? data.items : [];

    const normalized = items.map((item: Record<string, string>) => ({
      title: item.title,
      link: item.link,
      pubDate: item.pubDate,
      thumbnail: item.thumbnail,
      contentSnippet: item.description?.replace(/<[^>]+>/g, "").slice(0, 180) ?? ""
    }));

    return Response.json(normalized);
  } catch {
    return Response.json([]);
  }
}
