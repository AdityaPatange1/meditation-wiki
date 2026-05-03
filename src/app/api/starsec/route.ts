import { openai } from "@ai-sdk/openai";
import {
  convertToModelMessages,
  stepCountIs,
  streamText,
  type UIMessage,
} from "ai";
import { buildStarsecSystemPrompt } from "@/lib/starsec-prompt";

export const maxDuration = 60;
export const runtime = "nodejs";

const DEFAULT_MODEL = "gpt-4.1-mini";

export async function POST(req: Request) {
  if (!process.env.OPENAI_API_KEY) {
    return Response.json(
      {
        error:
          "OpenAI is not configured. Set OPENAI_API_KEY in the environment to enable Starsec.",
      },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const messages = (body as { messages?: UIMessage[] }).messages;
  if (!Array.isArray(messages) || messages.length === 0) {
    return Response.json({ error: "Missing messages array." }, { status: 400 });
  }

  const modelId = process.env.OPENAI_MODEL?.trim() || DEFAULT_MODEL;
  const system = buildStarsecSystemPrompt(messages);

  const model = openai.responses(modelId);

  const modelMessages = await convertToModelMessages(messages, {
    ignoreIncompleteToolCalls: true,
  });

  const result = streamText({
    model,
    system,
    messages: modelMessages,
    tools: {
      web_search: openai.tools.webSearch({ searchContextSize: "medium" }),
    },
    stopWhen: stepCountIs(10),
  });

  return result.toUIMessageStreamResponse();
}
