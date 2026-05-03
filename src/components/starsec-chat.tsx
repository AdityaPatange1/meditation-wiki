"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, isTextUIPart, type UIMessage } from "ai";
import { MarkdownContent } from "@/components/markdown-content";
import { AlertCircle, Loader2, MessageCircle, Send, Square } from "lucide-react";
import { useMemo, useRef, useEffect } from "react";

const MD_WRAP =
  "starsec-md text-sm leading-relaxed text-zinc-800 dark:text-zinc-200 [&_a]:font-medium [&_a]:text-zinc-900 [&_a]:underline [&_a]:underline-offset-2 dark:[&_a]:text-zinc-100 [&_blockquote]:border-l-2 [&_blockquote]:border-zinc-300 [&_blockquote]:pl-3 [&_blockquote]:text-zinc-600 dark:[&_blockquote]:border-zinc-600 dark:[&_blockquote]:text-zinc-400 [&_code]:rounded [&_code]:bg-zinc-100 [&_code]:px-1 [&_code]:py-0.5 [&_code]:text-[0.85em] dark:[&_code]:bg-zinc-900 [&_h2]:mt-4 [&_h2]:text-base [&_h2]:font-semibold [&_h2]:text-zinc-900 dark:[&_h2]:text-zinc-50 [&_h3]:mt-3 [&_h3]:text-sm [&_h3]:font-semibold [&_li]:mt-1 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mt-2 [&_p]:first:mt-0 [&_ul]:list-disc [&_ul]:pl-5";

function getTextParts(message: UIMessage): string {
  return message.parts
    .filter(isTextUIPart)
    .map((p) => p.text)
    .join("");
}

function toolLabel(part: UIMessage["parts"][number]): string | null {
  if (typeof part.type === "string" && part.type.startsWith("tool-")) {
    const name = part.type.slice("tool-".length);
    return name === "web_search" ? "Web search" : `Tool: ${name}`;
  }
  if (part.type === "dynamic-tool" && "toolName" in part) {
    const name = String((part as { toolName: string }).toolName);
    return name === "web_search" ? "Web search" : `Tool: ${name}`;
  }
  return null;
}

function ToolActivity({ part }: { part: UIMessage["parts"][number] }) {
  const label = toolLabel(part);
  if (!label) return null;
  if (!("state" in part)) return null;
  const { state } = part as { state: string };
  if (state === "output-available") {
    return (
      <p className="mt-2 rounded border border-zinc-200 bg-white px-2 py-1.5 text-xs text-zinc-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400">
        {label} finished.
      </p>
    );
  }
  if (state === "output-error") {
    return (
      <p className="mt-2 text-xs text-red-600 dark:text-red-400">
        {label} could not complete.
      </p>
    );
  }
  return (
    <p className="mt-2 inline-flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />
      {label}…
    </p>
  );
}

function AssistantMessage({ message }: { message: UIMessage }) {
  return (
    <div className="rounded-md border border-zinc-300 bg-zinc-50 px-3 py-2 text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50">
      <p className="text-xs font-semibold uppercase tracking-wide text-zinc-600 dark:text-zinc-300">
        Starsec
      </p>
      <div className="mt-2 space-y-2">
        {message.parts.map((part, idx) => {
          if (part.type === "text") {
            const text = part.text;
            if (!text.trim()) return null;
            return (
              <MarkdownContent
                key={`${message.id}-t-${idx}`}
                markdown={text}
                className={MD_WRAP}
              />
            );
          }
          if (part.type === "source-url") {
            return (
              <p key={`${message.id}-s-${idx}`} className="text-xs text-zinc-500">
                <a
                  className="font-medium text-zinc-800 underline-offset-2 hover:underline dark:text-zinc-200"
                  href={part.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {part.title ?? part.url}
                </a>
              </p>
            );
          }
          if (part.type.startsWith("tool-") || part.type === "dynamic-tool") {
            return <ToolActivity key={`${message.id}-k-${idx}`} part={part} />;
          }
          return null;
        })}
      </div>
    </div>
  );
}

function UserMessage({ message }: { message: UIMessage }) {
  const text = getTextParts(message);
  return (
    <div className="rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50">
      <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
        You
      </p>
      <p className="mt-1 whitespace-pre-wrap">{text}</p>
    </div>
  );
}

function ChatLoadingRow({ phase }: { phase: "submitted" | "streaming" }) {
  const label =
    phase === "submitted"
      ? "Sending your message…"
      : "Starsec is responding…";
  return (
    <div
      className="flex items-center gap-3 rounded-md border border-zinc-200 bg-white px-3 py-2.5 text-sm text-zinc-700 shadow-sm dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300"
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label={label}
    >
      <Loader2
        className="h-5 w-5 shrink-0 animate-spin text-zinc-900 dark:text-zinc-100"
        aria-hidden
      />
      <span>{label}</span>
    </div>
  );
}

export function StarsecChat() {
  const logRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: "/api/starsec",
      }),
    [],
  );

  const { messages, sendMessage, status, error, stop, clearError } = useChat({
    id: "starsec-home",
    transport,
  });

  const busy = status === "streaming" || status === "submitted";
  const loadingPhase: "submitted" | "streaming" | null =
    status === "submitted" ? "submitted" : status === "streaming" ? "streaming" : null;

  useEffect(() => {
    logRef.current?.lastElementChild?.scrollIntoView({ block: "end" });
  }, [messages, status, loadingPhase]);

  return (
    <section
      aria-labelledby="starsec-heading"
      className="flex min-h-[min(28rem,70vh)] flex-col rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
    >
      <div className="mb-3 flex items-center gap-2">
        <MessageCircle className="h-5 w-5 text-zinc-900 dark:text-zinc-100" aria-hidden />
        <div>
          <h2 id="starsec-heading" className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
            Starsec
          </h2>
          <p className="text-xs text-zinc-600 dark:text-zinc-400">
            Powered by OpenAI and web search, with glossary excerpts injected on every
            turn so wiki language stays authoritative.
          </p>
        </div>
      </div>

      <div
        className="mb-3 rounded-md border border-dashed border-zinc-200 bg-zinc-50/80 px-3 py-2 text-xs leading-relaxed text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-400"
        role="note"
      >
        I&apos;m <strong>Starsec</strong>. Ask about a technique, text, or felt quality.
        I cite the bundled glossary first, then answer with Markdown—including live web
        context when it helps.
      </div>

      {error ? (
        <div
          className="mb-3 flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-900 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-100"
          role="alert"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          <div className="min-w-0 flex-1">
            <p className="font-medium">Something went wrong</p>
            <p className="mt-1 text-xs opacity-90">{error.message}</p>
            <button
              type="button"
              className="mt-2 text-xs font-semibold underline underline-offset-2"
              onClick={() => clearError()}
            >
              Dismiss
            </button>
          </div>
        </div>
      ) : null}

      <div
        ref={logRef}
        role="log"
        aria-relevant="additions"
        aria-live="polite"
        className="min-h-0 flex-1 space-y-3 overflow-y-auto rounded-md border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-900/40"
      >
        {messages.length === 0 ? (
          <p className="text-sm text-zinc-500 dark:text-zinc-400">No messages yet.</p>
        ) : (
          messages.map((m) =>
            m.role === "user" ? (
              <UserMessage key={m.id} message={m} />
            ) : (
              <AssistantMessage key={m.id} message={m} />
            ),
          )
        )}
        {loadingPhase ? <ChatLoadingRow phase={loadingPhase} /> : null}
      </div>

      <form
        ref={formRef}
        className="mt-3 flex shrink-0 flex-col gap-2 border-t border-zinc-100 pt-3 dark:border-zinc-800/80"
        onSubmit={async (e) => {
          e.preventDefault();
          const form = e.currentTarget;
          const fd = new FormData(form);
          const text = String(fd.get("message") ?? "").trim();
          if (!text || busy) return;
          await sendMessage({ text });
          form.reset();
        }}
      >
        <label className="sr-only" htmlFor="starsec-input">
          Message Starsec
        </label>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
          <textarea
            id="starsec-input"
            name="message"
            rows={2}
            required
            disabled={busy}
            placeholder="Ask about a term you are practicing or reading about…"
            aria-describedby="starsec-input-hint"
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing) return;
              if (e.key !== "Enter" || e.shiftKey) return;
              e.preventDefault();
              if (busy) return;
              formRef.current?.requestSubmit();
            }}
            className="min-h-[44px] min-w-0 flex-1 resize-y rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm placeholder:text-zinc-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:placeholder:text-zinc-500 dark:focus-visible:outline-zinc-100"
          />
        <div className="flex gap-2">
          {busy ? (
            <button
              type="button"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-md border border-zinc-300 bg-white px-4 text-sm font-semibold text-zinc-900 shadow-sm hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900"
              onClick={() => void stop()}
            >
              <Square className="h-4 w-4" aria-hidden />
              Stop
            </button>
          ) : null}
          <button
            type="submit"
            disabled={busy}
            className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-md bg-zinc-900 px-4 text-sm font-semibold text-white shadow-sm transition enabled:hover:bg-zinc-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-zinc-100 dark:text-zinc-900 dark:enabled:hover:bg-zinc-200 dark:focus-visible:outline-zinc-100 sm:flex-initial"
          >
            {busy ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            ) : (
              <Send className="h-4 w-4" aria-hidden />
            )}
            {busy ? "Sending…" : "Send"}
          </button>
        </div>
        </div>
        <p
          id="starsec-input-hint"
          className="text-[11px] leading-snug text-zinc-500 dark:text-zinc-500"
        >
          <kbd className="rounded border border-zinc-300 bg-zinc-100 px-1 font-mono text-[10px] dark:border-zinc-600 dark:bg-zinc-900">
            Enter
          </kbd>{" "}
          to send ·{" "}
          <kbd className="rounded border border-zinc-300 bg-zinc-100 px-1 font-mono text-[10px] dark:border-zinc-600 dark:bg-zinc-900">
            Shift
          </kbd>
          +
          <kbd className="rounded border border-zinc-300 bg-zinc-100 px-1 font-mono text-[10px] dark:border-zinc-600 dark:bg-zinc-900">
            Enter
          </kbd>{" "}
          for a new line
        </p>
      </form>
    </section>
  );
}
