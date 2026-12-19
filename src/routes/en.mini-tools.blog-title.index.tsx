import { createFileRoute } from "@tanstack/react-router";
import { ContentTitleGenerator } from "@/components/content-mini-generators";
export const Route = createFileRoute("/en/mini-tools/blog-title/")({ head: () => ({ meta: [{ title: "Blog Title Generator | AIFind" }, { name: "description", content: "Generate SEO-aware blog title ideas for your topic and audience." }] }), component: () => <ContentTitleGenerator locale="en" kind="blog" /> });
