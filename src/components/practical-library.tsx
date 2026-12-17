import { useEffect, useMemo, useState } from "react";
import { Bookmark, Copy, Search, Sparkles, Workflow, WandSparkles } from "lucide-react";
import { prompts, workflows } from "@/data/practical-content";

type Locale = "ko" | "en";
type Mode = "prompts" | "workflows";

const categories = {
  ko: [
    ["all", "전체"], ["blog", "블로그"], ["youtube", "유튜브"], ["shorts", "숏폼"],
    ["writing", "글쓰기"], ["image", "이미지"], ["document", "문서"], ["meeting", "회의"],
    ["marketing", "마케팅"], ["coding", "개발"], ["english", "학습"], ["travel", "일상"],
  ],
  en: [
    ["all", "All"], ["blog", "Blog"], ["youtube", "YouTube"], ["shorts", "Shorts"],
    ["writing", "Writing"], ["image", "Images"], ["document", "Documents"], ["meeting", "Meetings"],
    ["marketing", "Marketing"], ["coding", "Development"], ["english", "Learning"], ["travel", "Everyday"],
  ],
} as const;

const workflowCategoryMap: Record<string, string[]> = {
  blog: ["blog", "블로그", "publishing", "article", "post", "뉴스레터"],
  youtube: ["youtube", "유튜브", "video", "영상", "channel"],
  shorts: ["shorts", "short", "쇼츠", "숏폼", "reels", "릴스", "vertical"],
  writing: ["writing", "글쓰기", "copy", "카피", "draft", "writing"],
  image: ["image", "이미지", "photo", "사진", "banner", "배너", "visual", "design"],
  document: ["document", "문서", "report", "보고서", "presentation", "ppt", "slide", "슬라이드"],
  meeting: ["meeting", "회의", "minutes", "회의록", "action items", "담당 업무"],
  marketing: ["marketing", "마케팅", "campaign", "캠페인", "social", "sns", "customer", "고객"],
  coding: ["development", "개발", "coding", "code", "website", "웹사이트", "app", "앱", "software"],
  english: ["learning", "학습", "english", "영어", "study", "시험", "exam", "language"],
  travel: ["everyday", "일상", "travel", "여행", "daily", "itinerary", "일정"],
};

export function PracticalLibrary({ locale, mode }: { locale: Locale; mode: Mode }) {
  const en = locale === "en";
  const isPrompt = mode === "prompts";
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [saved, setSaved] = useState<string[]>([]);
  const [onlySaved, setOnlySaved] = useState(false);
  const [copied, setCopied] = useState("");

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("aifind-practical-favorites") || "[]");
      setSaved(Array.isArray(stored) ? stored : []);
    } catch {
      setSaved([]);
    }
  }, []);

  const toggleSaved = (id: string) => {
    setSaved((current) => {
      const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
      try {
        localStorage.setItem("aifind-practical-favorites", JSON.stringify(next));
      } catch {
        // Favorites remain available for the current session if storage is blocked.
      }
      return next;
    });
  };

  const matchesCategory = (value: string, selected: string) => {
    if (selected === "all") return true;
    const normalized = value.toLowerCase();
    return (workflowCategoryMap[selected] || [selected]).some((term) => normalized.includes(term));
  };

  const promptList = useMemo(
    () =>
      prompts.filter((item) => {
        const searchable = [item.title[locale], item.description[locale], item.prompt[locale]]
          .join(" ")
          .toLowerCase();
        return (
          (!query || searchable.includes(query.toLowerCase())) &&
          matchesCategory(item.category, category) &&
          (!onlySaved || saved.includes(item.id))
        );
      }),
    [query, category, onlySaved, saved, locale],
  );

  const workflowList = useMemo(
    () =>
      workflows.filter((item) => {
        const searchable = [
          item.title[locale],
          item.description[locale],
          ...item.steps.map((step) => step.detail[locale]),
        ]
          .join(" ")
          .toLowerCase();
        const categoryValue = item.category[locale];
        const categorySearchText = [
          categoryValue,
          item.title[locale],
          item.description[locale],
          ...item.steps.map((step) => [step.title[locale], step.detail[locale], step.tool[locale]].join(" ")),
        ].join(" ");
        return (
          (!query || searchable.includes(query.toLowerCase())) &&
          matchesCategory(categorySearchText, category) &&
          (!onlySaved || saved.includes(item.id))
        );
      }),
    [query, category, onlySaved, saved, locale],
  );

  const list = isPrompt ? promptList : workflowList;

  const copyText = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(id);
      window.setTimeout(() => setCopied(""), 1600);
    } catch {
      setCopied("failed");
    }
  };

  const heading = isPrompt
    ? en ? "Practical AI Prompts" : "실전 AI 프롬프트"
    : en ? "AI Workflow Recipes" : "AI 활용 레시피";

  return (
    <main>
      <header className="border-b bg-gradient-to-br from-background via-background to-brand-soft">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand">
            {isPrompt ? <WandSparkles className="size-4" /> : <Workflow className="size-4" />}
            {en ? "AIFIND PRACTICAL LIBRARY" : "AIFIND 실전 자료실"}
          </p>
          <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">{heading}</h1>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground">
            {isPrompt
              ? en
                ? "Copy ready-to-use prompts for work, content, marketing, learning, and everyday tasks."
                : "업무·콘텐츠·마케팅·학습에 바로 복사해 쓸 수 있는 프롬프트입니다."
              : en
                ? "Step-by-step ways to combine AI tools and complete real tasks."
                : "여러 AI 도구를 조합해 실제 업무를 해결하는 단계별 안내입니다."}
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs">
            <span className="rounded-full border bg-card px-3 py-1.5">
              {isPrompt ? (en ? "50 prompts" : "프롬프트 50개") : en ? "20 recipes" : "레시피 20개"}
            </span>
            <span className="rounded-full border bg-card px-3 py-1.5">
              {en ? "Korean & English" : "한국어·영어 지원"}
            </span>
            <span className="rounded-full border bg-card px-3 py-1.5">
              {en ? "Favorites saved on this device" : "즐겨찾기는 이 기기에 저장"}
            </span>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col gap-3 rounded-2xl border bg-card p-4 sm:flex-row">
          <label className="flex flex-1 items-center gap-2">
            <Search className="size-4 text-muted-foreground" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={en ? "Search by task or keyword..." : "업무나 키워드로 검색"}
              className="w-full bg-transparent py-2 text-sm outline-none"
            />
          </label>
          <button
            onClick={() => setOnlySaved((value) => !value)}
            className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-2 text-sm ${onlySaved ? "border-brand bg-brand-soft text-brand" : ""}`}
          >
            <Bookmark className="size-4" />
            {en ? "Saved only" : "즐겨찾기만"} (
            {saved.filter((id) => id.startsWith(isPrompt ? "prompt-" : "workflow-")).length})
          </button>
        </div>

        <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-2">
          {categories[locale].map(([id, label]) => (
            <button
              key={id}
              onClick={() => setCategory(id)}
              className={`shrink-0 rounded-full border px-3 py-1.5 text-xs ${category === id ? "border-brand bg-brand text-brand-foreground" : "bg-card text-muted-foreground"}`}
            >
              {label}
            </button>
          ))}
        </div>

        {isPrompt ? (
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {promptList.map((item) => (
              <article key={item.id} className="rounded-2xl border bg-card p-5">
                <div className="flex justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold text-brand">{item.category}</span>
                    <h2 className="mt-1 font-bold">{item.title[locale]}</h2>
                  </div>
                  <button onClick={() => toggleSaved(item.id)} aria-label="Favorite" className="p-2 text-brand">
                    <Bookmark className="size-4" fill={saved.includes(item.id) ? "currentColor" : "none"} />
                  </button>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{item.description[locale]}</p>
                <details className="mt-4 rounded-xl bg-muted/50 p-3">
                  <summary className="cursor-pointer text-sm font-semibold">{en ? "Show prompt" : "프롬프트 보기"}</summary>
                  <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed">{item.prompt[locale]}</p>
                </details>
                <button
                  onClick={() => copyText(item.id, item.prompt[locale])}
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-brand-foreground"
                >
                  <Copy className="size-4" />
                  {copied === item.id ? (en ? "Copied" : "복사 완료") : en ? "Copy prompt" : "프롬프트 복사"}
                </button>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {workflowList.map((item) => (
              <article key={item.id} className="rounded-2xl border bg-card p-5">
                <div className="flex justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold text-brand">{item.category[locale]}</span>
                    <h2 className="mt-1 font-bold">{item.title[locale]}</h2>
                  </div>
                  <button onClick={() => toggleSaved(item.id)} aria-label="Favorite" className="p-2 text-brand">
                    <Bookmark className="size-4" fill={saved.includes(item.id) ? "currentColor" : "none"} />
                  </button>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{item.description[locale]}</p>
                <ol className="mt-4 space-y-3">
                  {item.steps.map((step, index) => (
                    <li key={index} className="flex gap-3">
                      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-soft text-xs font-bold text-brand">
                        {index + 1}
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold">{step.title[locale]}</h3>
                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{step.detail[locale]}</p>
                        <p className="mt-1 text-xs font-medium text-brand">
                          {en ? "Suggested tool: " : "추천 도구: "}
                          {step.tool[locale]}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        )}

        {list.length === 0 && (
          <p className="mt-8 rounded-xl border p-8 text-center text-sm text-muted-foreground">
            {en ? "No results found." : "검색 결과가 없습니다."}
          </p>
        )}
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-12">
        <div className="flex gap-3 rounded-2xl border bg-muted/30 p-5">
          <Sparkles className="size-5 shrink-0 text-brand" />
          <p className="text-xs leading-relaxed text-muted-foreground">
            {en
              ? "AI features and pricing may change. Review generated content and verify important facts before use. Favorites are stored in this browser only."
              : "AI 도구의 기능과 요금은 변경될 수 있습니다. 생성 결과와 중요한 사실은 사용 전에 확인하세요. 즐겨찾기는 현재 브라우저에 저장됩니다."}
          </p>
        </div>
      </section>
    </main>
  );
}
