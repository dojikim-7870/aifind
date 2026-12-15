import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/section";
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
  blog: { name: "Blogging", description: "AI tools for blog post drafts, outlines, and content planning." },
  youtube: { name: "YouTube", description: "AI tools for YouTube planning, scripts, editing, and thumbnails." },
  shorts: { name: "Short-form Video", description: "Create vertical videos for Shorts and Reels faster with AI." },
  sns: { name: "Social Media", description: "AI tools for creating social content for Instagram, Threads, and more." },
  writing: { name: "Writing", description: "AI assistants for drafting, proofreading, and summarizing text." },
  image: { name: "Images", description: "AI tools for image generation and editing." },
  video: { name: "Video", description: "AI tools for video generation and editing." },
  music: { name: "Music", description: "AI tools for creating background music and sound effects." },
  voice: { name: "Voice", description: "AI tools for voice synthesis, text-to-speech, and dubbing." },
  document: { name: "Documents", description: "AI assistants for reports, proposals, and business documents." },
  pdf: { name: "PDF", description: "AI tools for summarizing PDFs and asking questions about documents." },
  excel: { name: "Excel", description: "AI tools for spreadsheet formulas, data cleanup, and analysis." },
  presentation: { name: "Presentations", description: "AI tools for creating presentation slides quickly." },
  meeting: { name: "Meeting Notes", description: "AI tools that transcribe, organize, and summarize meetings." },
  email: { name: "Email", description: "AI assistants for writing and refining business emails." },
  translate: { name: "Translation", description: "AI tools for high-quality translation between Korean and other languages." },
  automation: { name: "Automation", description: "AI tools that automate repetitive tasks and workflows." },
  marketing: { name: "Marketing", description: "AI tools for marketing strategy and content creation." },
  ads: { name: "Advertising", description: "AI tools for ad copy and creative production." },
  crm: { name: "Customer Management", description: "AI tools for customer support and organizing inquiries." },
  research: { name: "Research", description: "AI tools for research, source discovery, and fact checking." },
  "product-description": { name: "Product Descriptions", description: "AI tools for product details, descriptions, and sales copy." },
  ecommerce: { name: "E-commerce", description: "AI tools to help run and grow an online store." },
  smartstore: { name: "Smart Store", description: "AI tools for product pages and images for Korean Smart Store sellers." },
  "online-business": { name: "Online Business", description: "AI tools for solo businesses, side projects, and entrepreneurship." },
  coding: { name: "Coding", description: "AI assistants for writing, explaining, and debugging code." },
  website: { name: "Website Building", description: "AI tools for building websites faster." },
  app: { name: "App Development", description: "AI tools that improve application development productivity." },
  "code-review": { name: "Code Review", description: "AI tools for reviewing code and checking quality." },
  data: { name: "Data Analysis", description: "AI tools for data preparation, analysis, and visualization." },
  english: { name: "English", description: "AI tools for English learning and conversation practice." },
  language: { name: "Languages", description: "AI tools for learning foreign languages." },
  exam: { name: "Exam Preparation", description: "AI tools for study summaries, practice, and exam prep." },
  assignment: { name: "Assignments", description: "AI tools for organizing research and structuring assignments." },
  study: { name: "Study Support", description: "AI tools that organize learning materials and improve understanding." },
  travel: { name: "Travel", description: "AI tools for planning trips and organizing travel information." },
  cooking: { name: "Cooking", description: "AI tools for recipes, meal planning, and cooking ideas." },
  photo: { name: "Photography", description: "AI tools for photo enhancement and editing." },
  schedule: { name: "Scheduling", description: "AI tools for managing calendars and to-do lists." },
  personal: { name: "Personal Productivity", description: "AI tools for personal workflows, notes, and productivity." },
};

export const Route = createFileRoute("/categories")({
  head: () => ({
    meta: [
      { title: "Categories | Find AI Tools by Use Case - AIFind" },
      { name: "description", content: "Explore AI tools by use case, including content creation, productivity, business, development, education, and everyday life." },
      { property: "og:title", content: "AI Tool Categories | AIFind" },
      { property: "og:description", content: "Discover AI tools organized by what you want to accomplish." },
    ],
  }),
  component: CategoriesPage,
});

function CategoriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="CATEGORIES"
        title="Find AI Tools by Use Case"
        description="Know what you want to do? Browse a category to find the right AI tools quickly."
      />
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-10">
        {categoryGroups.map((group) => (
          <section key={group.label}>
            <h2 className="pb-4 text-lg font-extrabold">{groupLabels[group.label] ?? group.label}</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((c) => {
                const count = tools.filter((t) => t.categories.includes(c.slug)).length;
                const translated = categoryEnglish[c.slug];
                return (
                  <Link
                    key={c.slug}
                    to="/category/$slug"
                    params={{ slug: c.slug }}
                    className="flex items-start gap-3 rounded-2xl border bg-card p-4 shadow-card transition-all hover:-translate-y-0.5 hover:border-brand hover:shadow-elevated"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-lg">
                      {c.emoji}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-bold">
                        {translated?.name ?? c.name} <span className="text-xs font-medium text-muted-foreground">{count} tools</span>
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                        {translated?.description ?? c.description}
                      </span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
