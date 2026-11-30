import { NextRequest, NextResponse } from "next/server";
import { institutionLogos } from "@/lib/institution-logos";

export async function GET(request: NextRequest) {
  const name = request.nextUrl.searchParams.get("school")?.trim().toLowerCase();
  const institution = institutionLogos.find(item => item.name.toLowerCase() === name || item.aliases.some(alias => alias.toLowerCase() === name));
  if (!institution) return new NextResponse(null, { status: 404 });
  try {
    const site = new URL(institution.website);
    const response = await fetch(site, { headers: { "User-Agent": "Mozilla/5.0 NEXORA institution logo lookup" }, cache: "force-cache", next: { revalidate: 86400 } });
    if (!response.ok) return new NextResponse(null, { status: 404 });
    const html = await response.text();
    const tags = html.match(/<img\\b[^>]*>/gi) ?? [];
    let candidate = "";
    for (const tag of tags) {
      if (!/(logo|brand|crest|emblem)/i.test(tag)) continue;
      const src = tag.match(/(?:src|data-src)=["']([^"']+)["']/i)?.[1];
      if (!src || /^(data:|blob:)/i.test(src)) continue;
      const resolved = new URL(src, site);
      if (resolved.hostname !== site.hostname && !resolved.hostname.endsWith("." + site.hostname)) continue;
      if (!/\\.(png|jpe?g|webp|svg)(?:[?#]|$)/i.test(resolved.href)) continue;
      candidate = resolved.href;
      break;
    }
    if (!candidate) return new NextResponse(null, { status: 404 });
    return NextResponse.redirect(candidate, { status: 302, headers: { "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800" } });
  } catch { return new NextResponse(null, { status: 404 }); }
}
