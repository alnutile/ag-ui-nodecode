// app/page.tsx
"use client";

import { useState, FormEvent } from "react";
import { useCopilotChat } from "@copilotkit/react-core";
import { TextMessage, MessageRole } from "@copilotkit/runtime-client-gql";

export default function Home() {
  const { visibleMessages, appendMessage, isLoading } = useCopilotChat();
  const [input, setInput] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    await appendMessage(new TextMessage({ 
      role: MessageRole.User, 
      content: input.trim() 
    }));
    setInput("");
  }

  return (
    <div className="min-h-screen max-w-3xl mx-auto p-6 flex flex-col gap-4">
      <h1 className="text-2xl font-semibold">Copilot demo</h1>

      {/* transcript */}
      <div className="flex-1 border rounded-lg p-4 overflow-y-auto space-y-3">
        {visibleMessages.map((m, i) => {
          if (m.isTextMessage()) {
            return (
              <div key={i} className={m.role === "user" ? "text-right" : "text-left"}>
                <div
                  className={
                    "inline-block rounded-xl px-3 py-2 " +
                    (m.role === "user" ? "bg-black text-white" : "bg-gray-100")
                  }
                >
                  {m.content}
                </div>
              </div>
            );
          }
          return null;
        })}
        {isLoading && <div className="text-sm text-gray-500">Thinking…</div>}
      </div>

      {/* input */}
      <form onSubmit={onSubmit} className="flex gap-2">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask me something…"
          className="flex-1 border rounded-lg p-3 h-24"
        />
        <button
          type="submit"
          className="h-24 px-5 rounded-lg bg-black text-white disabled:opacity-50"
          disabled={isLoading || !input.trim()}
        >
          Send
        </button>
      </form>
    </div>
  );
}
