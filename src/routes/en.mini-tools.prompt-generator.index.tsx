import { createFileRoute } from "@tanstack/react-router";
import { PromptGenerator } from "@/components/prompt-generator";

export const Route = createFileRoute("/en/mini-tools/prompt-generator/")({
  head: () => ({
    meta: [
      { title: "AI Prompt Generator | AIFind" },
      { name: "description", content: "Create a free, ready-to-use AI prompt by choosing a topic, audience, tone, and length." },
      { property: "og:title", content: "AI Prompt Generator | AIFind" },
    ],
  }),
  component: () => <PromptGenerator locale="en" />,
});
