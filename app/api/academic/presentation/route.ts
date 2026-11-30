import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 60;

type Slide = { title: string; body: string; layout?: string };

function instructions(topic: string, count: number, context: string) {
  return `Create a clear, academically appropriate school presentation. Topic: ${topic || "derive a suitable title from the supplied material"}. Create exactly ${count} slides. Context: ${context || "school presentation"}. Return ONLY valid JSON with this shape: {"title":"...","slides":[{"title":"...","body":"...","layout":"split"}],"references":["..."]}. Include a meaningful title slide, logical progression, explanations and examples, a conclusion, and references only when actually supported by supplied material or verifiable source details. Do not invent citations, statistics, quotations, or facts. If source material is incomplete, state limitations in the relevant slide. Keep slide text concise and presentation-ready. Use varied layouts from cover, split, image, cards, data, quote.`;
}

async function callAI(input: any[], apiKey: string) {
  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      input,
      temperature: 0.35,
      text: { format: { type: "json_object" } }
    })
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error?.message || "The presentation service could not complete this request.");
  const output = data.output?.flatMap((item: any) => item.content || []).find((part: any) => part.type === "output_text")?.text;
  if (!output) throw new Error("The AI service returned an empty presentation.");
  return JSON.parse(output);
}

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) return NextResponse.json({ error: "AI presentation generation is not configured. Add OPENAI_API_KEY to your Render environment." }, { status: 503 });
    const contentType = request.headers.get("content-type") || "";
    let topic = "", count = 10, context = "", mode = "ai";
    let inputContent: any[] = [];
    if (contentType.includes("multipart/form-data")) {
      const form = await request.formData();
      topic = String(form.get("topic") || "");
      count = Math.min(25, Math.max(5, Number(form.get("slideCount") || 10)));
      context = String(form.get("context") || "");
      mode = String(form.get("mode") || "upload");
      const textParts: string[] = [];
      for (const entry of form.getAll("files")) {
        if (!(entry instanceof File) || !entry.size) continue;
        if (entry.size > 15 * 1024 * 1024) throw new Error(`${entry.name} is too large. Please keep each file under 15 MB.`);
        const bytes = Buffer.from(await entry.arrayBuffer());
        if (entry.type === "text/plain" || entry.name.toLowerCase().endsWith(".txt")) {
          textParts.push(`SOURCE FILE: ${entry.name}\n${bytes.toString("utf8").slice(0, 50000)}`);
        } else if (entry.type === "application/pdf" || entry.name.toLowerCase().endsWith(".pdf")) {
          inputContent.push({ type: "input_file", filename: entry.name, file_data: `data:application/pdf;base64,${bytes.toString("base64")}` });
        } else if (entry.type.startsWith("image/")) {
          inputContent.push({ type: "input_image", image_url: `data:${entry.type};base64,${bytes.toString("base64")}` });
        } else {
          throw new Error("For now, upload PDF, TXT, JPG, PNG or WEBP files. Convert Word or PowerPoint files to PDF first.");
        }
      }
      if (textParts.length) inputContent.push({ type: "input_text", text: textParts.join("\n\n").slice(0, 60000) });
      if (!inputContent.length) throw new Error("Choose at least one PDF, TXT or image file.");
    } else {
      const body = await request.json();
      topic = String(body.topic || "");
      count = Math.min(25, Math.max(5, Number(body.slideCount || 10)));
      context = String(body.context || "");
      mode = String(body.mode || "ai");
    }
    if (mode === "ai" && !topic.trim()) return NextResponse.json({ error: "Enter a presentation topic first." }, { status: 400 });
    const prompt = instructions(topic, count, context);
    const content = [{ type: "input_text", text: prompt }, ...inputContent];
    const presentation = await callAI([{ role: "user", content }], apiKey);
    const slides: Slide[] = Array.isArray(presentation.slides) ? presentation.slides.slice(0, count) : [];
    if (!slides.length) throw new Error("No slides were returned. Please try again.");
    return NextResponse.json({ presentation: { ...presentation, slides }, sourceMode: mode, slideCount: slides.length });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Something went wrong while creating the presentation." }, { status: 500 });
  }
}
