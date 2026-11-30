import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 60;

type Slide = { title: string; body: string; layout?: string };
type InputPart = Record<string, unknown>;

const MAX_FILE_BYTES = 15 * 1024 * 1024;
const MAX_FILES = 12;

function makePrompt(topic: string, count: number, context: string, mode: string) {
  return [
    "You are NEXORA Academic Studio, an assistant that turns school topics and supplied study materials into clear, useful classroom presentations.",
    "Return only a valid JSON object with keys: title (string), slides (array), references (array of strings).",
    "Each slide must have title, body, and layout. Allowed layouts: cover, split, image, cards, data, quote.",
    `Create exactly ${count} slides.`,
    topic ? `Presentation topic: ${topic}` : "If no topic is supplied, infer a suitable title from the uploaded material.",
    context ? `Student and lecturer instructions: ${context}` : "",
    mode === "ai" ? "Create an original academic presentation with a logical progression, clear explanations, relevant examples, a conclusion, and references where supportable." : "Use the uploaded files and photographs as the primary source. Extract the important ideas accurately, organise them into slides, and do not add unsupported details.",
    "Use concise, presentation-ready language. Include a meaningful opening, background or definitions where appropriate, main ideas, examples or applications, a summary/conclusion, and references only when source details are genuinely present or reliably known.",
    "Never invent citations, authors, dates, statistics, quotations, page numbers, or URLs. If a source does not provide enough evidence, say so briefly rather than guessing.",
    "Avoid repeating the same layout on every slide. Do not put long essay paragraphs on slides."
  ].filter(Boolean).join("\n\n");
}

function getOutputText(data: any): string {
  const parts = data.output?.flatMap((item: any) => item.content || []) || [];
  return parts.find((part: any) => part.type === "output_text")?.text || "";
}

async function generate(input: InputPart[], apiKey: string) {
  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      input: [{ role: "user", content: input }],
      text: { format: { type: "json_object" } }
    })
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error?.message || "The AI presentation service could not complete the request.");
  }

  const output = getOutputText(data);
  if (!output) throw new Error("The AI service returned an empty presentation. Please try again.");

  let parsed: any;
  try {
    parsed = JSON.parse(output);
  } catch {
    throw new Error("The AI response could not be read as a presentation. Please try again.");
  }
  return parsed;
}

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "AI presentation generation is not configured. Add OPENAI_API_KEY to your Render environment variables." },
        { status: 503 }
      );
    }

    const contentType = request.headers.get("content-type") || "";
    const isMultipart = contentType.includes("multipart/form-data");
    let topic = "";
    let context = "";
    let mode = "ai";
    let slideCount = 10;
    const content: InputPart[] = [];

    if (isMultipart) {
      const form = await request.formData();
      topic = String(form.get("topic") || "").trim();
      context = String(form.get("context") || "").trim().slice(0, 12000);
      mode = String(form.get("mode") || "upload");
      slideCount = Number(form.get("slideCount") || 10);

      const files = form.getAll("files").filter((entry): entry is File => entry instanceof File && entry.size > 0);
      if (!files.length) {
        return NextResponse.json({ error: "Choose at least one PDF, text file or image." }, { status: 400 });
      }
      if (files.length > MAX_FILES) {
        return NextResponse.json({ error: `Please upload no more than ${MAX_FILES} files at a time.` }, { status: 400 });
      }

      let totalBytes = 0;
      const textFiles: string[] = [];
      for (const file of files) {
        if (file.size > MAX_FILE_BYTES) {
          return NextResponse.json({ error: `${file.name} is larger than 15 MB. Please choose a smaller file.` }, { status: 413 });
        }
        totalBytes += file.size;
        if (totalBytes > 45 * 1024 * 1024) {
          return NextResponse.json({ error: "The total upload is too large. Keep all selected files under 45 MB combined." }, { status: 413 });
        }

        const bytes = Buffer.from(await file.arrayBuffer());
        const lowerName = file.name.toLowerCase();
        const mime = file.type.toLowerCase();

        if (mime === "text/plain" || lowerName.endsWith(".txt")) {
          textFiles.push(`SOURCE FILE: ${file.name}\n${bytes.toString("utf8").slice(0, 50000)}`);
        } else if (mime === "application/pdf" || lowerName.endsWith(".pdf")) {
          content.push({
            type: "input_file",
            filename: file.name,
            file_data: `data:application/pdf;base64,${bytes.toString("base64")}`
          });
        } else if (mime.startsWith("image/") || /\.(png|jpe?g|webp|gif)$/i.test(lowerName)) {
          const imageMime = mime.startsWith("image/") ? mime : "image/jpeg";
          content.push({
            type: "input_image",
            image_url: `data:${imageMime};base64,${bytes.toString("base64")}`
          });
        } else {
          return NextResponse.json(
            { error: `“${file.name}” is not supported yet. Use PDF, TXT, JPG, PNG or WEBP files. Convert Word or PowerPoint documents to PDF first.` },
            { status: 415 }
          );
        }
      }

      if (textFiles.length) {
        content.push({ type: "input_text", text: textFiles.join("\n\n").slice(0, 60000) });
      }
      if (!content.length) {
        return NextResponse.json({ error: "No readable content was found in the selected files." }, { status: 400 });
      }
    } else {
      const body = await request.json();
      topic = String(body.topic || "").trim();
      context = String(body.context || "").trim().slice(0, 12000);
      mode = String(body.mode || "ai");
      slideCount = Number(body.slideCount || 10);
    }

    slideCount = Number.isFinite(slideCount) ? Math.min(25, Math.max(5, Math.round(slideCount))) : 10;
    if (mode === "ai" && !topic) {
      return NextResponse.json({ error: "Enter a presentation topic first." }, { status: 400 });
    }

    content.unshift({ type: "input_text", text: makePrompt(topic, slideCount, context, mode) });
    const result = await generate(content, apiKey);
    if (!Array.isArray(result.slides) || !result.slides.length) {
      throw new Error("The AI did not return any slides. Please try again.");
    }

    const slides: Slide[] = result.slides.slice(0, slideCount).map((slide: any, index: number) => ({
      title: String(slide.title || `Slide ${index + 1}`).slice(0, 180),
      body: String(slide.body || "").slice(0, 3500),
      layout: ["cover", "split", "image", "cards", "data", "quote"].includes(slide.layout) ? slide.layout : (index === 0 ? "cover" : "split")
    }));

    return NextResponse.json({
      presentation: {
        title: String(result.title || topic || "School Presentation"),
        slides,
        references: Array.isArray(result.references) ? result.references.map((item: unknown) => String(item)).slice(0, 20) : []
      },
      sourceMode: mode,
      slideCount: slides.length
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Something went wrong while creating the presentation." },
      { status: 500 }
    );
  }
}
