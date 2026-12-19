import { createFileRoute } from "@tanstack/react-router";
import { ContentTitleGenerator } from "@/components/content-mini-generators";
export const Route = createFileRoute("/mini-tools/youtube-title/")({ head: () => ({ meta: [{ title: "유튜브 제목 생성기 | AIFind" }, { name: "description", content: "영상 주제와 키워드로 유튜브 제목 아이디어를 무료로 만들어 보세요." }] }), component: () => <ContentTitleGenerator locale="ko" kind="youtube" /> });
