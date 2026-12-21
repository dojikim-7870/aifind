import { createFileRoute } from "@tanstack/react-router";
import { tools } from "@/data/tools";
import { sortTools } from "@/lib/search";

export const Route = createFileRoute("/en/new")({
  head: () => ({ meta: [{ title: "New AI Tools | AIFind" }, { name: "description", content: "Browse the latest AI tools added to AIFind." }] }),
  component: () => {
    const newest = sortTools(tools.filter((tool) => tool.isNew), "new");
    return <main className="mx-auto max-w-6xl px-4 py-10"><div className="mb-8"><p className="text-xs font-bold uppercase tracking-wider text-brand">Recently added</p><h1 className="mt-2 text-3xl font-extrabold">New AI Tools</h1><p className="mt-3 text-sm text-muted-foreground">Browse the latest tools added to AIFind.</p></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{newest.map((tool) => <article key={tool.slug} className="rounded-2xl border bg-card p-5"><h2 className="font-bold">{tool.name}</h2><p className="mt-3 text-sm text-muted-foreground">{tool.slug === "hol-guard" ? "Local security for supported AI coding agents." : tool.slug === "vidkr" ? "AI video and image creation with free signup points." : tool.slug === "vellm" ? "Turn photos into short AI videos." : tool.slug === "stemtab" ? "Separate music stems and create draft sheet music." : tool.slug === "everygen-ai" ? "Generate images and videos from text or reference images." : tool.slug === "icodeeasy" ? "Connect coding agents to AI models and monitor token usage costs." : tool.description}</p><a className="mt-4 inline-block text-sm font-semibold text-brand hover:underline" href={`/en/tools/${tool.slug}`}>View details →</a></article>)}</div></main>;
  },
});
