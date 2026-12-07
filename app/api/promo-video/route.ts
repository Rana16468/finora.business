import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import path from "node:path";
import { Readable } from "node:stream";

export const runtime = "nodejs";

const videoPath = path.join(process.cwd(), "utility", "finora_promo.mp4");

function videoHeaders(size: number) {
  return {
    "Accept-Ranges": "bytes",
    "Cache-Control": "public, max-age=3600",
    "Content-Disposition": 'inline; filename="finora_promo.mp4"',
    "Content-Type": "video/mp4",
    "Content-Length": String(size),
  };
}

async function getVideoStats() {
  return stat(videoPath).catch((error: NodeJS.ErrnoException) => {
    if (error.code === "ENOENT") return null;
    throw error;
  });
}

export async function HEAD() {
  const file = await getVideoStats();
  if (!file) return new Response("Video not found.", { status: 404 });
  return new Response(null, { headers: videoHeaders(file.size) });
}

export async function GET(request: Request) {
  const file = await getVideoStats();
  if (!file) return new Response("Video not found.", { status: 404 });

  const headers = videoHeaders(file.size);
  const range = request.headers.get("range");

  if (!range) {
    const stream = createReadStream(videoPath);
    return new Response(Readable.toWeb(stream) as ReadableStream, { headers });
  }

  const match = /^bytes=(\d*)-(\d*)$/.exec(range);
  if (!match || (!match[1] && !match[2])) {
    return new Response(null, {
      status: 416,
      headers: { "Content-Range": `bytes */${file.size}` },
    });
  }

  const suffixLength = match[1] ? null : Number(match[2]);
  const start = suffixLength === null ? Number(match[1]) : Math.max(file.size - suffixLength, 0);
  const end = match[2] && match[1] ? Math.min(Number(match[2]), file.size - 1) : file.size - 1;
  if (start >= file.size || end < start) {
    return new Response(null, {
      status: 416,
      headers: { "Content-Range": `bytes */${file.size}` },
    });
  }

  const contentLength = end - start + 1;
  const stream = createReadStream(videoPath, { start, end });
  return new Response(Readable.toWeb(stream) as ReadableStream, {
    status: 206,
    headers: {
      ...headers,
      "Content-Length": String(contentLength),
      "Content-Range": `bytes ${start}-${end}/${file.size}`,
    },
  });
}
