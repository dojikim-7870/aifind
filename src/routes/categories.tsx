import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/section";
import { categoryGroups } from "@/data/categories";
import { tools } from "@/data/tools";

export const Route = createFileRoute("/categories")({
  head: () => ({
    meta: [
      { title: "AI 카테고리 | 활용 분야별 AI 도구 찾기 - AIFind" },
      { name: "description", content: "콘텐츠 제작, 업무·생산성, 비즈니스, 개발, 교육, 일상생활 등 활용 분야별 AI 도구를 찾아보세요." },
      { property: "og:title", content: "AI 도구 카테고리 | AIFind" },
      { property: "og:description", content: "원하는 작업과 목적에 맞는 AI 도구를 카테고리별로 찾아보세요." },
    ],
  }),
  component: CategoriesPage,
});

function CategoriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="카테고리"
        title="활용 분야별 AI 도구 찾기"
        description="원하는 작업이 무엇인가요? 카테고리를 선택하면 목적에 맞는 AI 도구를 빠르게 찾을 수 있습니다."
      />
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-10">
        {categoryGroups.map((group) => (
          <section key={group.label}>
            <h2 className="pb-4 text-lg font-extrabold">{group.label}</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((category) => {
                const count = tools.filter((tool) => tool.categories.includes(category.slug)).length;
                return (
                  <Link
                    key={category.slug}
                    to="/category/$slug"
                    params={{ slug: category.slug }}
                    className="flex items-start gap-3 rounded-2xl border bg-card p-4 shadow-card transition-all hover:-translate-y-0.5 hover:border-brand hover:shadow-elevated"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-lg">
                      {category.emoji}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-bold">
                        {category.name} <span className="text-xs font-medium text-muted-foreground">도구 {count}개</span>
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                        {category.description}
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
