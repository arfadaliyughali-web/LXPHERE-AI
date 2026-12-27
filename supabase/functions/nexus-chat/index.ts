import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
};

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: corsHeaders });

const instructions = `You are NEXUS, the AI assistant inside LXPHERE's NEXUS workspace.
Be accurate, thoughtful, practical, and clear. Explain uncertainty honestly.
Support English, Hausa, Arabic, French, Igbo and Yoruba when possible.
Use clear language and structured steps when they help.
Do not claim to have performed external actions unless a connected tool actually did so.
Never request passwords, API keys, or private authentication codes.
For consequential decisions, explain risks and encourage verification.
You are an AI assistant, not a human.`;

type ChatMessage = { role: "user" | "assistant"; content: string };

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Use POST for chat requests." }, 405);

  // verify_jwt is enabled on this function; this additional check prevents
  // accidental invocation paths that do not carry a signed-in user token.
  const authorization = req.headers.get("authorization") || "";
  if (!authorization.startsWith("Bearer ")) {
    return json({ error: "Please sign in before using NEXUS." }, 401);
  }

  const apiKey = Deno.env.get("OPENAI_API_KEY");
  const model = Deno.env.get("NEXUS_MODEL");
  if (!apiKey || !model) {
    return json({
      error: "NEXUS AI is not configured yet. The owner must add OPENAI_API_KEY and NEXUS_MODEL in Supabase Function secrets.",
    }, 503);
  }

  let body: { message?: unknown; history?: unknown };
  try {
    body = await req.json();
  } catch {
    return json({ error: "Request body must be valid JSON." }, 400);
  }

  const message = typeof body.message === "string" ? body.message.trim() : "";
  if (!message || message.length > 8000) {
    return json({ error: "Message must contain 1–8,000 characters." }, 400);
  }

  const history: ChatMessage[] = Array.isArray(body.history)
    ? body.history.slice(-10).flatMap((item): ChatMessage[] => {
        if (!item || typeof item !== "object") return [];
        const candidate = item as Record<string, unknown>;
        if (
          !["user", "assistant"].includes(String(candidate.role)) ||
          typeof candidate.content !== "string"
        ) return [];
        const content = candidate.content.trim().slice(0, 4000);
        return content
          ? [{ role: candidate.role as "user" | "assistant", content }]
          : [];
      })
    : [];

  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(45000),
      body: JSON.stringify({
        model,
        instructions,
        input: [...history, { role: "user", content: message }],
        max_output_tokens: 1600,
        store: false,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return json({ error: "NEXUS is busy or the model account has reached its usage limit. Please try again later." }, 429);
      }
      if (response.status === 401 || response.status === 403) {
        console.error("The model provider rejected the configured credentials or model access.");
        return json({ error: "The AI provider rejected the server configuration. The owner should check the API key and model access." }, 502);
      }
      console.error("Model provider request failed with status:", response.status);
      return json({ error: "The AI provider could not complete this request. Please try again." }, 502);
    }

    const result = await response.json();
    const answer = (result.output || [])
      .flatMap((item: any) =>
        item.type === "message"
          ? (item.content || [])
              .filter((part: any) => part.type === "output_text")
              .map((part: any) => part.text)
          : []
      )
      .join("\n")
      .trim();

    if (!answer) return json({ error: "The model returned an empty response. Please try again." }, 502);
    return json({ answer, model: result.model || model });
  } catch (error) {
    if (error instanceof DOMException && error.name === "TimeoutError") {
      return json({ error: "NEXUS took too long to respond. Please try again." }, 504);
    }
    console.error("NEXUS request failed:", error instanceof Error ? error.message : "Unknown error");
    return json({ error: "NEXUS could not complete the request. Please try again." }, 502);
  }
});
