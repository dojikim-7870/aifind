import { createFileRoute, Link } from "@tanstack/react-router";
import { Hash, MessageSquareText, PenLine, Youtube } from "lucide-react";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const tools = [
  { to: "/en/mini-tools/prompt-generator", title: "Prompt Generator", description: "Create ready-to-use prompts for your favorite AI assistant.", Icon: MessageSquareText },
  { to: "/en/mini-tools/youtube-title", title: "YouTube Title Generator", description: "Get 10 title ideas tailored to your video topic.", Icon: Youtube },
  { to: "/en/mini-tools/blog-title", title: "Blog Title Generator", description: "Create blog title ideas based on keywords and readers.", Icon: PenLine },
  { to: "/en/mini-tools/hashtag-generator", title: "Hashtag Mixer", description: "Build hashtag combinations for your topic and platform.", Icon: Hash },
];

export const Route = createFileRoute("/en/mini-tools/")({
  head: () => ({ meta: [{ title: "AI Mini Tools | AIFind" }, { name: "description", content: "Free mini tools for prompts, YouTube titles, blog titles, and hashtags." }] }),
  component: function EnglishMiniToolsPage() {
    return <main className="container mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <div className="mx-auto mb-10 max-w-3xl text-center"><p className="mb-3 text-xs font-semibold tracking-widest text-muted-foreground">AIFIND MINI TOOLS</p><h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">AI Mini Tools</h1><p className="mt-3 text-muted-foreground">Free, practical tools for content creation and everyday work.</p></div>
      <div className="grid gap-4 sm:grid-cols-2">{tools.map(({to,title,description,Icon})=><Link key={to} to={to} className="group block"><Card className="h-full transition-all group-hover:-translate-y-1 group-hover:border-primary/50 group-hover:shadow-md"><CardHeader className="gap-3"><div className="grid size-12 place-items-center rounded-xl bg-primary/10 text-primary"><Icon className="size-6"/></div><div><CardTitle>{title}</CardTitle></div><CardDescription>{description}</CardDescription></CardHeader></Card></Link>)}</div>
    </main>;
  },
});
