import { createFileRoute } from "@tanstack/react-router";
import { ContentTitleGenerator } from "@/components/content-mini-generators";
export const Route = createFileRoute("/en/mini-tools/youtube-title/")({ head: () => ({ meta: [{ title: "YouTube Title Generator | AIFind" }, { name: "description", content: "Generate YouTube title ideas from your video topic and keywords." }] }), component: () => <ContentTitleGenerator locale="en" kind="youtube" /> });
