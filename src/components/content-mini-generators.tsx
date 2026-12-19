import { useMemo, useState } from "react";
import { Check, Copy, Hash, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

type Locale = "ko" | "en";
type TitleKind = "youtube" | "blog";
type HashtagPlatform = "instagram" | "youtube" | "tiktok" | "blog";

const ui = {
  ko: {
    topic: "콘텐츠 주제", keyword: "핵심 키워드", summary: "내용 요약 (선택)", audience: "대상 독자",
    style: "제목 스타일", generate: "제목 만들기", copy: "복사", copyAll: "전체 복사", copied: "복사 완료",
    placeholder: "예: 초보자를 위한 AI 활용법", keywordPlaceholder: "예: 무료 AI 도구",
    summaryPlaceholder: "영상이나 글에서 다룰 핵심 내용을 간단히 적어 주세요.",
    audiencePlaceholder: "예: AI를 처음 사용하는 직장인",
    required: "주제와 핵심 키워드를 입력하면 더 좋은 결과를 만들 수 있습니다.",
    youtubeTitle: "유튜브 제목 생성기", youtubeDesc: "영상 주제와 키워드로 클릭을 유도하는 제목 아이디어를 만드세요.",
    blogTitle: "블로그 제목 생성기", blogDesc: "검색 의도와 독자를 고려한 블로그 제목 아이디어를 만드세요.",
    styles: ["호기심 유발형", "숫자·목록형", "문제 해결형", "초보자 안내형", "검색 최적화형"],
    stylesBlog: ["검색 최적화형", "정보·가이드형", "질문형", "후기·경험형", "목록·정리형"],
    platform: "게시 플랫폼", language: "해시태그 언어", korean: "한국어", english: "영어", mixed: "한국어 + 영어",
    hashtagTitle: "해시태그 조합기", hashtagDesc: "게시물 주제와 플랫폼에 맞춰 해시태그 조합을 만들어 보세요.",
    platforms: { instagram: "인스타그램", youtube: "유튜브", tiktok: "틱톡", blog: "블로그" },
    tags: "추천 해시태그", note: "해시태그는 주제와 입력한 키워드를 바탕으로 브라우저에서 조합한 제안입니다. 실제 인기 순위나 실시간 검색량을 의미하지 않습니다.",
    footer: "무료로 이용할 수 있습니다. 입력 내용은 브라우저에서 처리되며 별도 서버로 전송되지 않습니다.",
    result: "추천 결과", addSummary: "영상/글 요약", general: "일반 독자",
  },
  en: {
    topic: "Content topic", keyword: "Main keyword", summary: "Content summary (optional)", audience: "Target audience",
    style: "Title style", generate: "Generate titles", copy: "Copy", copyAll: "Copy all", copied: "Copied",
    placeholder: "e.g. Practical AI tips for beginners", keywordPlaceholder: "e.g. free AI tools",
    summaryPlaceholder: "Briefly describe what your video or article covers.",
    audiencePlaceholder: "e.g. professionals new to AI",
    required: "Add a topic and a main keyword for more relevant ideas.",
    youtubeTitle: "YouTube Title Generator", youtubeDesc: "Create engaging YouTube title ideas from your topic and keywords.",
    blogTitle: "Blog Title Generator", blogDesc: "Create blog title ideas that consider search intent and your readers.",
    styles: ["Curiosity-driven", "Numbered list", "Problem-solving", "Beginner-friendly", "Search-focused"],
    stylesBlog: ["SEO-focused", "Informational guide", "Question-based", "Review and experience", "List and roundup"],
    platform: "Platform", language: "Hashtag language", korean: "Korean", english: "English", mixed: "Korean + English",
    hashtagTitle: "Hashtag Mixer", hashtagDesc: "Build hashtag combinations based on your post topic and platform.",
    platforms: { instagram: "Instagram", youtube: "YouTube", tiktok: "TikTok", blog: "Blog" },
    tags: "Suggested hashtags", note: "These suggestions are composed in your browser from the topic and keywords. They are not live popularity rankings or search-volume data.",
    footer: "Free to use. Your input is processed in your browser and is not sent to a server.",
    result: "Suggestions", addSummary: "Video/article summary", general: "General readers",
  },
};

async function copyText(value: string) {
  try { await navigator.clipboard.writeText(value); }
  catch {
    const area = document.createElement("textarea");
    area.value = value; document.body.appendChild(area); area.select();
    document.execCommand("copy"); area.remove();
  }
}

export function ContentTitleGenerator({ locale, kind }: { locale: Locale; kind: TitleKind }) {
  const t = ui[locale];
  const [topic, setTopic] = useState("");
  const [keyword, setKeyword] = useState("");
  const [summary, setSummary] = useState("");
  const [audience, setAudience] = useState("");
  const [style, setStyle] = useState("");
  const [copied, setCopied] = useState(-1);
  const isYouTube = kind === "youtube";
  const title = isYouTube ? t.youtubeTitle : t.blogTitle;
  const description = isYouTube ? t.youtubeDesc : t.blogDesc;
  const styles = isYouTube ? t.styles : t.stylesBlog;
  const results = useMemo(() => {
    const subject = topic.trim() || (locale === "ko" ? "AI 활용법" : "using AI");
    const key = keyword.trim() || subject;
    const who = audience.trim() || t.general;
    const detail = summary.trim();
    const templates = isYouTube
      ? (locale === "ko" ? [
          `${key}, 아직도 이렇게 하고 있나요? 꼭 알아야 할 ${subject}`,
          `초보자도 쉽게 따라 하는 ${subject} 방법 ${detail ? "｜핵심만 정리" : ""}`,
          `${subject} 완벽 정리: 시간 낭비를 줄이는 핵심 팁 7가지`,
          `왜 ${key}가 중요할까? 직접 활용해 본 결과`,
          `${who}라면 알아야 할 ${subject}의 모든 것`,
          `${key} 시작 전 반드시 확인할 5가지`,
          `모르면 손해 보는 ${subject} 활용 꿀팁`,
          `${subject}, 가장 쉬운 방법부터 차근차근 알려드립니다`,
          `${key}로 달라지는 작업 방식: 실전 활용 가이드`,
          `오늘 바로 써먹는 ${subject} 핵심 요약`,
        ] : [
          `Still Doing ${key} the Hard Way? Try This ${subject} Guide`,
          `How to Get Started with ${subject}: A Beginner's Guide`,
          `${subject}: 7 Practical Tips to Save Time`,
          `Why ${key} Matters: What You Should Know`,
          `The Complete ${subject} Guide for ${who}`,
          `5 Things to Know Before Using ${key}`,
          `Don't Miss These Practical ${subject} Tips`,
          `The Easiest Way to Understand ${subject}`,
          `A Practical Guide to Using ${key} Effectively`,
          `${subject} Explained: The Key Takeaways`,
        ])
      : (locale === "ko" ? [
          `${key}란? ${who}를 위한 ${subject} 완벽 가이드`,
          `${subject} 쉽게 시작하는 방법: 초보자를 위한 단계별 정리`,
          `${key} 활용법 7가지와 알아두면 좋은 팁`,
          `${subject}, 무엇이 궁금하신가요? 자주 묻는 질문 정리`,
          `직접 알아본 ${subject} 경험과 유용한 정보`,
          `${key} 선택 전 확인해야 할 핵심 사항 5가지`,
          `${subject} 한눈에 보기: 장점부터 활용 방법까지`,
          `${who}라면 알아야 할 ${key} 실전 가이드`,
          `${subject} 비교·정리: 나에게 맞는 방법 찾기`,
          `${key} 관련 핵심 정보와 실제 활용 사례`,
        ] : [
          `What Is ${key}? A Complete ${subject} Guide for ${who}`,
          `How to Get Started with ${subject}: A Step-by-Step Guide`,
          `7 Practical Ways to Use ${key} Effectively`,
          `${subject}: Common Questions Answered`,
          `What I Learned About ${subject}: Tips and Insights`,
          `5 Things to Check Before Choosing ${key}`,
          `${subject} Explained: Benefits, Uses, and Tips`,
          `A Practical ${key} Guide for ${who}`,
          `Comparing ${subject}: How to Find the Right Option`,
          `Key Facts and Real-World Uses of ${key}`,
        ]);
    const prefix = style && style !== styles[0] ? (locale === "ko" ? `[${style}] ` : `[${style}] `) : "";
    return templates.map((v) => prefix + v);
  }, [topic, keyword, summary, audience, style, locale, isYouTube, styles, t.general]);
  return <div className="container mx-auto max-w-5xl px-4 py-10 sm:py-14">
    <div className="mx-auto mb-8 max-w-3xl text-center">
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold text-muted-foreground"><Sparkles className="size-3.5" />AIFIND MINI TOOLS</div>
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
      <p className="mt-3 text-muted-foreground">{description}</p>
    </div>
    <div className="grid gap-6 lg:grid-cols-2">
      <Card><CardHeader><CardTitle>{locale === "ko" ? "조건 입력" : "Your content details"}</CardTitle><CardDescription>{locale === "ko" ? "주제와 키워드를 입력하고 원하는 스타일을 선택하세요." : "Enter your topic and keyword, then choose a style."}</CardDescription></CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2"><Label>{t.topic}</Label><Input value={topic} onChange={e=>setTopic(e.target.value)} placeholder={t.placeholder}/></div>
          <div className="space-y-2"><Label>{t.keyword}</Label><Input value={keyword} onChange={e=>setKeyword(e.target.value)} placeholder={t.keywordPlaceholder}/></div>
          <div className="space-y-2"><Label>{t.audience}</Label><Input value={audience} onChange={e=>setAudience(e.target.value)} placeholder={t.audiencePlaceholder}/></div>
          <div className="space-y-2"><Label>{t.style}</Label><Select value={style} onValueChange={setStyle}><SelectTrigger><SelectValue placeholder={locale === "ko" ? "스타일 선택" : "Choose a style"}/></SelectTrigger><SelectContent>{styles.map(v=><SelectItem key={v} value={v}>{v}</SelectItem>)}</SelectContent></Select></div>
          <div className="space-y-2"><Label>{t.summary}</Label><Textarea value={summary} onChange={e=>setSummary(e.target.value)} placeholder={t.summaryPlaceholder} rows={3}/></div>
          <p className="text-xs text-muted-foreground">{t.required}</p>
        </CardContent>
      </Card>
      <Card><CardHeader><CardTitle>{t.result}</CardTitle><CardDescription>{locale === "ko" ? "마음에 드는 제목을 골라 복사하세요." : "Choose a title and copy it to use."}</CardDescription></CardHeader>
        <CardContent className="space-y-3">{results.map((v,i)=><div key={i} className="flex items-start gap-2 rounded-lg border p-3"><span className="min-w-6 pt-0.5 text-sm font-semibold text-muted-foreground">{i+1}.</span><p className="flex-1 text-sm leading-6">{v}</p><Button size="sm" variant="outline" onClick={async()=>{await copyText(v);setCopied(i);}} className="shrink-0 gap-1"><Copy className="size-3.5"/>{copied===i?t.copied:t.copy}</Button></div>)}
          <Button className="w-full gap-2" variant="secondary" onClick={()=>copyText(results.join("\n"))}><Copy className="size-4"/>{t.copyAll}</Button>
        </CardContent>
      </Card>
    </div>
    <p className="mt-8 text-center text-xs text-muted-foreground">{t.footer}</p>
  </div>;
}

export function HashtagGenerator({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const [topic,setTopic]=useState("");
  const [keywords,setKeywords]=useState("");
  const [platform,setPlatform]=useState<HashtagPlatform>("instagram");
  const [language,setLanguage]=useState("mixed");
  const [copied,setCopied]=useState(false);
  const clean = (s:string) => s.trim().replace(/^#+/,"").replace(/[^\\p{L}\\p{N}_]/gu,"");
  const tags = useMemo(() => {
    const source = [topic,...keywords.split(/[,，\\n]/)].map(clean).filter(Boolean);
    const unique = Array.from(new Set(source));
    const english = language === "english";
    const core = unique.map(v=>"#"+v);
    const generic = english
      ? ["#contentcreator","#tipsandtricks","#howto","#learnsomethingnew","#dailyinspiration"]
      : ["#콘텐츠","#꿀팁","#정보공유","#일상","#추천"];
    const platformTags: Record<HashtagPlatform,string[]> = {
      instagram: english?["#instagramtips","#reels","#instadaily"]:["#인스타그램","#릴스","#인스타그램추천"],
      youtube: english?["#youtube","#youtubeshorts","#video"]:["#유튜브","#유튜브쇼츠","#영상"],
      tiktok: english?["#tiktok","#fyp","#tiktoktips"]:["#틱톡","#숏폼","#틱톡추천"],
      blog: english?["#blogging","#blogger","#blogtips"]:["#블로그","#블로그팁","#블로그추천"],
    };
    const translatedCore = language === "mixed" ? unique.map(v=>"#"+v) : core;
    return Array.from(new Set([...translatedCore,...platformTags[platform],...generic])).slice(0,15);
  },[topic,keywords,platform,language]);
  return <div className="container mx-auto max-w-5xl px-4 py-10 sm:py-14">
    <div className="mx-auto mb-8 max-w-3xl text-center"><div className="mb-3 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold text-muted-foreground"><Hash className="size-3.5"/>AIFIND MINI TOOLS</div><h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{t.hashtagTitle}</h1><p className="mt-3 text-muted-foreground">{t.hashtagDesc}</p></div>
    <div className="grid gap-6 lg:grid-cols-2">
      <Card><CardHeader><CardTitle>{locale==="ko"?"게시물 정보":"Post details"}</CardTitle><CardDescription>{locale==="ko"?"주제와 키워드를 입력해 주세요.":"Enter your topic and keywords."}</CardDescription></CardHeader><CardContent className="space-y-4">
        <div className="space-y-2"><Label>{t.topic}</Label><Input value={topic} onChange={e=>setTopic(e.target.value)} placeholder={t.placeholder}/></div>
        <div className="space-y-2"><Label>{t.keyword}</Label><Textarea value={keywords} onChange={e=>setKeywords(e.target.value)} placeholder={locale==="ko"?"키워드를 쉼표로 구분해 입력하세요.":"Separate keywords with commas."} rows={3}/></div>
        <div className="space-y-2"><Label>{t.platform}</Label><Select value={platform} onValueChange={(v)=>setPlatform(v as HashtagPlatform)}><SelectTrigger><SelectValue/></SelectTrigger><SelectContent>{(Object.keys(t.platforms) as HashtagPlatform[]).map(v=><SelectItem key={v} value={v}>{t.platforms[v]}</SelectItem>)}</SelectContent></Select></div>
        <div className="space-y-2"><Label>{t.language}</Label><Select value={language} onValueChange={setLanguage}><SelectTrigger><SelectValue/></SelectTrigger><SelectContent><SelectItem value="korean">{t.korean}</SelectItem><SelectItem value="english">{t.english}</SelectItem><SelectItem value="mixed">{t.mixed}</SelectItem></SelectContent></Select></div>
      </CardContent></Card>
      <Card><CardHeader><CardTitle>{t.tags}</CardTitle><CardDescription>{t.result}</CardDescription></CardHeader><CardContent className="space-y-4">
        <div className="flex flex-wrap gap-2">{tags.map(tag=><span key={tag} className="rounded-full bg-muted px-3 py-2 text-sm">{tag}</span>)}</div>
        <Button className="w-full gap-2" onClick={async()=>{await copyText(tags.join(" "));setCopied(true);}}><Copy className="size-4"/>{copied?t.copied:t.copyAll}</Button>
        <p className="text-xs leading-5 text-muted-foreground">{t.note}</p>
      </CardContent></Card>
    </div>
    <p className="mt-8 text-center text-xs text-muted-foreground">{t.footer}</p>
  </div>;
}
