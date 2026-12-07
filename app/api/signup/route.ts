import { POST as submitPost } from "../submit/route";

export const runtime = "edge";

export async function POST(request: Request) {
  return submitPost(request);
}
