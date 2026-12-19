import { createFileRoute } from "@tanstack/react-router";
import { PromptGenerator } from "@/components/prompt-generator";

export const Route = createFileRoute("/mini-tools/prompt-generator/")({
  head: () => ({
    meta: [
      { title: "AI 프롬프트 생성기 | AIFind" },
      { name: "description", content: "주제, 대상, 말투와 분량을 선택해 나만의 AI 프롬프트를 무료로 만들어 보세요." },
    ],
  }),
  component: () => <PromptGenerator locale="ko" />,
});
