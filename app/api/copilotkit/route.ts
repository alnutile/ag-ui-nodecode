// app/api/copilotkit/route.ts
import { copilotRuntimeNextJSAppRouterEndpoint, OpenAIAdapter, CopilotRuntime } from "@copilotkit/runtime";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

const runtime = copilotRuntimeNextJSAppRouterEndpoint({
  runtime: new CopilotRuntime(),
  serviceAdapter: new OpenAIAdapter({
    openai,
    model: "gpt-4o-mini",
  }),
  endpoint: "/api/copilotkit",
});

export const POST = runtime.POST;
export const GET = runtime.GET;
export const OPTIONS = runtime.OPTIONS;
