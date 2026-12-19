import { createFileRoute, Link } from "@tanstack/react-router";
import { Hash, MessageSquareText, PenLine, Youtube } from "lucide-react";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const tools = [
  { to: "/mini-tools/prompt-generator", title: "프롬프트 생성기", subtitle: "Prompt Generator", description: "원하는 작업에 맞는 AI 프롬프트를 만들어 보세요.", Icon: MessageSquareText },
  { to: "/mini-tools/youtube-title", title: "유튜브 제목 생성기", subtitle: "YouTube Title Generator", description: "영상 주제에 어울리는 제목 아이디어 10개를 추천합니다.", Icon: Youtube },
  { to: "/mini-tools/blog-title", title: "블로그 제목 생성기", subtitle: "Blog Title Generator", description: "검색 키워드와 독자를 고려한 블로그 제목을 만듭니다.", Icon: PenLine },
  { to: "/mini-tools/hashtag-generator", title: "해시태그 조합기", subtitle: "Hashtag Generator", description: "게시물 주제와 플랫폼에 맞는 해시태그를 조합합니다.", Icon: Hash },
];

export const Route = createFileRoute("/mini-tools/")({
  head: () => ({ meta: [{ title: "AI 미니 도구 | AIFind" }, { name: "description", content: "프롬프트, 유튜브 제목, 블로그 제목, 해시태그를 간편하게 만드는 무료 AI 미니 도구 모음입니다." }] }),
  component: function MiniToolsPage() {
    return <main className="container mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <div className="mx-auto mb-10 max-w-3xl text-center"><p className="mb-3 text-xs font-semibold tracking-widest text-muted-foreground">AIFIND MINI TOOLS</p><h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">AI 미니 도구</h1><p className="mt-3 text-muted-foreground">콘텐츠 제작과 일상 업무에 유용한 무료 도구를 이용해 보세요.</p></div>
      <div className="grid gap-4 sm:grid-cols-2">{tools.map(({to,title,subtitle,description,Icon})=><Link key={to} to={to} className="group block"><Card className="h-full transition-all group-hover:-translate-y-1 group-hover:border-primary/50 group-hover:shadow-md"><CardHeader className="gap-3"><div className="grid size-12 place-items-center rounded-xl bg-primary/10 text-primary"><Icon className="size-6"/></div><div><CardTitle>{title}</CardTitle><p className="mt-1 text-sm font-medium text-muted-foreground">{subtitle}</p></div><CardDescription>{description}</CardDescription></CardHeader></Card></Link>)}</div>
    </main>;
  },
});
