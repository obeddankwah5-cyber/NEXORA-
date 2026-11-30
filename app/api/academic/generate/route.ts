import { NextRequest, NextResponse } from "next/server";

type Work = { title?: string; author?: { family?: string; given?: string }[]; published?: { "date-parts"?: number[][] }; "published-print"?: { "date-parts"?: number[][] }; DOI?: string; URL?: string; "container-title"?: string[]; volume?: string; issue?: string; page?: string };

async function findSources(query: string) {
  const url = new URL("https://api.crossref.org/works");
  url.searchParams.set("query.bibliographic", query);
  url.searchParams.set("rows", "8");
  url.searchParams.set("select", "title,author,published,published-print,DOI,URL,container-title,volume,issue,page");
  const response = await fetch(url, { headers: { "User-Agent": "NEXORA Academic Studio (mailto:hello@nexora.app)" }, cache: "no-store" });
  if (!response.ok) throw new Error("Research source search is temporarily unavailable.");
  const data = await response.json();
  return (data.message?.items ?? []).filter((w: Work) => w.title?.[0] && w.DOI).slice(0, 8).map((w: Work) => {
    const dateParts = w.published?.["date-parts"]?.[0] ?? w["published-print"]?.["date-parts"]?.[0] ?? [];
    return {
      title: w.title?.[0] ?? "",
      authors: (w.author ?? []).map(a => [a.family, a.given].filter(Boolean).join(", ")).filter(Boolean),
      year: dateParts[0] ?? null,
      journal: w["container-title"]?.[0] ?? "",
      doi: w.DOI,
      url: w.URL ?? `https://doi.org/${w.DOI}`,
      volume: w.volume ?? "",
      issue: w.issue ?? "",
      pages: w.page ?? ""
    };
  });
}

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) return NextResponse.json({ error: "Academic generation is not configured yet. Add OPENAI_API_KEY in Render environment settings to activate it." }, { status: 503 });
    const body = await request.json();
    const title = String(body.title ?? "").trim();
    const brief = String(body.brief ?? "").trim();
    if (!title && !brief) return NextResponse.json({ error: "Enter an assignment title or description to begin." }, { status: 400 });
    const course = String(body.course ?? "").trim();
    const level = String(body.level ?? "Undergraduate").trim();
    const wordCount = Math.min(8000, Math.max(500, Number(body.wordCount) || 1800));
    const supplied = String(body.materials ?? "").slice(0, 24000);
    const researchQuery = [title, brief, course].filter(Boolean).join(" ");
    const references = await findSources(researchQuery).catch(() => []);
    const sourceContext = references.length ? JSON.stringify(references) : "No independently retrieved references were available. Do not invent citations or references. Clearly mark claims that need sources.";
    const prompt = `You are NEXORA Academic Studio, an academic writing and learning assistant. Prepare a rigorous, readable first draft from the student's title/brief. This is a draft for the student to review, personalise and verify, not a claim of guaranteed grades or a substitute for learning.
Return ONLY valid JSON with keys: title, abstract, outline (array of strings), sections (array of objects with heading and body), conclusion, limitations (array of strings), references (array of objects with apa and doi), reviewChecklist (array of strings).
Requirements:
- Target approximately ${wordCount} words excluding references. Level: ${level}. Course: ${course || "not supplied"}.
- Answer the actual brief, use a logical introduction/background, developed critical discussion with examples, and a conclusion that answers the question.
- Cite retrieved sources in author-date style in the text, and include only sources from the supplied retrieved source list. Never invent authors, dates, journals, page numbers, DOIs, facts, statistics or citations.
- If the sources are insufficient for a claim, mark it [SOURCE NEEDED] and add a note to limitations. Never make up a reference.
- Use supplied notes/materials as priority evidence; distinguish them from external sources. Do not claim to have read any files not included in the supplied text.
- Include a clear outline and practical review checklist. Encourage the student to verify their institution's citation style and add course-specific readings.
Assignment title: ${title || "Create a suitable title from the brief"}
Assignment brief: ${brief || "No separate brief supplied"}
Student materials/notes: ${supplied || "None supplied"}
Retrieved Crossref source records (use only if relevant): ${sourceContext}`;
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
        temperature: 0.35,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: "Produce accurate academic drafts. Never fabricate references or pretend that unsupported claims are verified." },
          { role: "user", content: prompt }
        ]
      })
    });
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      return NextResponse.json({ error: error.error?.message || "The academic writing service could not complete this request." }, { status: 502 });
    }
    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    if (!content) return NextResponse.json({ error: "The writing service returned an empty response. Please try again." }, { status: 502 });
    let assignment;
    try { assignment = JSON.parse(content); } catch { return NextResponse.json({ error: "The draft could not be formatted. Please try again." }, { status: 502 }); }
    return NextResponse.json({ assignment, sources: references, sourceCount: references.length });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Something went wrong. Please try again." }, { status: 500 });
  }
}
