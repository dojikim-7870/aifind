import { createFileRoute, Link } from "@tanstack/react-router";
import { categoryGroups } from "@/data/categories";
import { tools } from "@/data/tools";

const groupLabels: Record<string, string> = {
  "콘텐츠 제작": "Content Creation",
  "업무·생산성": "Work & Productivity",
  "비즈니스·마케팅": "Business & Marketing",
  "개발": "Development",
  "교육·학습": "Education & Learning",
  "일상생활": "Everyday Life",
};

const categoryEnglish: Record<string, { name: string; description: string }> = {
  blog: { name: "Blogging", description: "AI tools for blog drafts, outlines, and content planning." },
  youtube: { name: "YouTube", description: "AI tools for planning, scripting, editing, and thumbnails." },
  shorts: { name: "Short-form Video", description: "Create vertical videos for Shorts and Reels with AI." },
  sns: { name: "Social Media", description: "AI tools for social content across Instagram, Threads, and more." },
  writing: { name: "Writing", description: "AI assistants for drafting, proofreading, and summarizing text." },
  image: { name: "Image Generation & Editing", description: "AI tools for generating, retouching, and editing images." },
  video: { name: "Video Creation & Editing", description: "AI tools for video creation, editing, and enhancement." },
  music: { name: "Music", description: "AI tools for creating music, background tracks, and sound effects." },
  voice: { name: "Voice & Audio", description: "AI tools for voice synthesis, text-to-speech, and dubbing." },
  document: { name: "Document Writing", description: "AI tools for reports, proposals, and business documents." },
  pdf: { name: "PDF", description: "AI tools for PDF summaries and document question answering." },
  excel: { name: "Spreadsheets & Excel", description: "AI tools for spreadsheet formulas, cleanup, and analysis." },
  presentation: { name: "Presentations", description: "AI tools for creating polished presentation slides." },
  meeting: { name: "Meeting Notes", description: "AI tools that transcribe, organize, and summarize meetings." },
  email: { name: "Email Writing", description: "AI assistants for writing and refining professional emails." },
  translate: { name: "Translation", description: "AI tools for translating between languages." },
  automation: { name: "Workflow Automation", description: "AI tools that automate repetitive tasks and workflows." },
  marketing: { name: "Marketing", description: "AI tools for marketing strategy, campaigns, and content." },
  ads: { name: "Advertising", description: "AI tools for ad copy, creatives, and campaign assets." },
  crm: { name: "Customer Management", description: "AI tools for customer support and managing inquiries." },
  research: { name: "Research & Market Insights", description: "AI tools for research, source discovery, and fact-checking." },
  "product-description": { name: "Product Descriptions", description: "AI tools for product details, listings, and sales copy." },
  ecommerce: { name: "E-commerce", description: "AI tools to help operate and grow online stores." },
  smartstore: { name: "Smart Store", description: "AI tools for product pages and visuals for Smart Store sellers." },
  "online-business": { name: "Online Business", description: "AI tools for solo businesses, side projects, and entrepreneurship." },
  coding: { name: "Coding", description: "AI assistants for writing, explaining, and debugging code." },
  website: { name: "Website Building", description: "AI tools for building and improving websites." },
  app: { name: "App Development", description: "AI tools that support application development." },
  "code-review": { name: "Code Review", description: "AI tools for reviewing code and improving quality." },
  data: { name: "Data Analysis", description: "AI tools for data preparation, analysis, and visualization." },
  english: { name: "English Learning", description: "AI tools for English study and conversation practice." },
  language: { name: "Language Learning", description: "AI tools for learning languages and practicing conversation." },
  exam: { name: "Exam Preparation", description: "AI tools for study summaries, practice questions, and exam prep." },
  assignment: { name: "Assignments", description: "AI tools for research, outlining, and organizing assignments." },
  study: { name: "Study Support", description: "AI tools that organize learning materials and improve understanding." },
  travel: { name: "Travel Planning", description: "AI tools for planning trips and organizing travel information." },
  cooking: { name: "Cooking & Meal Planning", description: "AI tools for recipes, meal plans, and cooking ideas." },
  photo: { name: "Photo Editing", description: "AI tools for photo enhancement, retouching, and editing." },
  schedule: { name: "Scheduling & To-do Lists", description: "AI tools for calendars, schedules, and task management." },
  personal: { name: "Personal Productivity", description: "AI tools for personal workflows, notes, and productivity." },
};

function englishTitleFromSlug(slug: string) {
  return slug.split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" ");
}

export const Route = createFileRoute("/en/categories")({
  head: () => ({
    meta: [
      { title: "AI Tool Categories | Browse by Use Case - AIFind" },
      { name: "description", content: "Browse AI tools by category and use case, from content creation and productivity to business, development, learning, and everyday life." },
      { name: "robots", content: "index,follow" },
    ],
    links: [{ rel: "canonical", href: "https://aifind.kr/en/categories" }],
  }),
  component: EnglishCategoriesPage,
});

function EnglishCategoriesPage() {
  return (
    <main>
      <header className="border-b bg-gradient-to-br from-background via-background to-brand-soft">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
          <p className="text-xs font-bold uppercase tracking-wider text-brand">CATEGORIES</p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Browse AI Tools by Category</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">Find the right AI tools for what you want to accomplish. Explore categories and practical use cases below.</p>
        </div>
      </header>
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-10">
        {categoryGroups.map((group) => (
          <section key={group.label}>
            <h2 className="pb-4 text-lg font-extrabold">{groupLabels[group.label] ?? "Explore Categories"}</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((category) => {
                const count = tools.filter((tool) => tool.categories.includes(category.slug)).length;
                const translated = categoryEnglish[category.slug];
                const name = translated?.name ?? englishTitleFromSlug(category.slug);
                const description = translated?.description ?? `Discover AI tools for ${name.toLowerCase()} and related tasks.`;
                return (
                  <Link key={category.slug} to="/en/category/$slug" params={{ slug: category.slug }} className="flex items-start gap-3 rounded-2xl border bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-lg">{category.emoji}</span>
                    <span className="min-w-0">
                      <span className="block text-sm font-bold">{name} <span className="text-xs font-medium text-muted-foreground">{count} tools</span></span>
                      <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">{description}</span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
