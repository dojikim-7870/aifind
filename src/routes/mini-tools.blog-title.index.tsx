import { createFileRoute } from "@tanstack/react-router";
import { ContentTitleGenerator } from "@/components/content-mini-generators";
export const Route = createFileRoute("/mini-tools/blog-title/")({ head: () => ({ meta: [{ title: "블로그 제목 생성기 | AIFind" }, { name: "description", content: "검색 키워드와 독자에 맞는 블로그 제목을 무료로 만들어 보세요." }] }), component: () => <ContentTitleGenerator locale="ko" kind="blog" /> });
