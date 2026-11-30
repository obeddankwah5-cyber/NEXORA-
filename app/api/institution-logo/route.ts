import { NextRequest, NextResponse } from "next/server";
import { findInstitution } from "@/lib/institution-logos";

function decodeHtml(value: string) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&#x2F;/gi, "/")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function getAttribute(tag: string, name: string) {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return tag.match(new RegExp("\\b" + escaped + "\\s*=\\s*(?:\"([^\"]*)\"|'([^']*)'|([^\\s>]+))", "i"))?.slice(1).find(Boolean);
}

function safeImageUrl(raw: string, site: URL) {
  try {
    const url = new URL(decodeHtml(raw.trim()), site);
    if (!["https:", "http:"].includes(url.protocol)) return "";
    if (url.username || url.password) return "";
    return url.href;
  } catch {
    return "";
  }
}

export async function GET(request: NextRequest) {
  const school = request.nextUrl.searchParams.get("school") ?? "";
  const institution = findInstitution(school);
  if (!institution) return new NextResponse(null, { status: 404 });

  try {
    const site = new URL(institution.website);
    const response = await fetch(site, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; NEXORAInstitutionLogo/1.0)",
        "Accept": "text/html,application/xhtml+xml"
      },
      redirect: "follow",
      cache: "force-cache",
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(9000)
    });
    if (!response.ok) return new NextResponse(null, { status: 404 });

    const html = await response.text();
    const candidates: string[] = [];
    const add = (raw?: string) => {
      if (!raw) return;
      const url = safeImageUrl(raw, new URL(response.url || site.href));
      if (url && !candidates.includes(url)) candidates.push(url);
    };

    // Prefer images explicitly identified as the institution's logo or crest.
    for (const tag of html.match(/<img\b[^>]*>/gi) ?? []) {
      const identity = [getAttribute(tag, "alt"), getAttribute(tag, "title"), getAttribute(tag, "class"), getAttribute(tag, "id"), getAttribute(tag, "aria-label")].filter(Boolean).join(" ");
      if (!/(logo|brand|crest|emblem|coat.of.arms|university.seal)/i.test(identity)) continue;
      add(getAttribute(tag, "src") || getAttribute(tag, "data-src") || getAttribute(tag, "data-lazy-src"));
      const srcset = getAttribute(tag, "srcset") || getAttribute(tag, "data-srcset");
      if (srcset) add(srcset.split(",").pop()?.trim().split(/\s+/)[0]);
    }

    // Open Graph and Twitter images are explicitly selected by the official site.
    for (const tag of html.match(/<meta\b[^>]*>/gi) ?? []) {
      const key = (getAttribute(tag, "property") || getAttribute(tag, "name") || "").toLowerCase();
      if (["og:image", "og:image:url", "twitter:image", "twitter:image:src"].includes(key)) {
        add(getAttribute(tag, "content"));
      }
    }

    // Finally, use a site icon only when no dedicated brand image is published.
    if (!candidates.length) {
      for (const tag of html.match(/<link\b[^>]*>/gi) ?? []) {
        const rel = (getAttribute(tag, "rel") || "").toLowerCase();
        if (!/(^|\s)(icon|apple-touch-icon)(\s|$)/.test(rel)) continue;
        add(getAttribute(tag, "href"));
      }
    }

    for (const candidate of candidates) {
      try {
        const imageResponse = await fetch(candidate, {
          method: "HEAD",
          headers: { "User-Agent": "Mozilla/5.0 NEXORA logo preview" },
          redirect: "follow",
          signal: AbortSignal.timeout(5000),
          cache: "force-cache",
          next: { revalidate: 86400 }
        });
        const type = imageResponse.headers.get("content-type") || "";
        if (imageResponse.ok && type.startsWith("image/")) {
          return NextResponse.redirect(candidate, {
            status: 302,
            headers: { "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800" }
          });
        }
      } catch {
        // Try the next official-site candidate.
      }
    }

    return new NextResponse(null, { status: 404 });
  } catch {
    return new NextResponse(null, { status: 404 });
  }
}
