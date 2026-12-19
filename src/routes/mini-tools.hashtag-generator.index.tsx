import { createFileRoute } from "@tanstack/react-router";
import { HashtagGenerator } from "@/components/content-mini-generators";
export const Route = createFileRoute("/mini-tools/hashtag-generator/")({ head: () => ({ meta: [{ title: "해시태그 조합기 | AIFind" }, { name: "description", content: "게시물 주제와 플랫폼에 맞는 해시태그를 무료로 조합해 보세요." }] }), component: () => <HashtagGenerator locale="ko" /> });
