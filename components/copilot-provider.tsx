"use client";

import { CopilotKit } from "@copilotkit/react-core";

export function CopilotClientProvider({
  children,
}: { children: React.ReactNode }) {
  return <CopilotKit runtimeUrl="/api/copilotkit">{children}</CopilotKit>;
}
