import { useState } from "react";
import { Copy, Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

type Locale = "ko" | "en";

const copy = {
  ko: {
    eyebrow: "AIFIND MINI TOOLS",
    title: "AI 프롬프트 생성기",
    description: "몇 가지 조건을 선택하면 바로 사용할 수 있는 프롬프트를 만들어 드립니다.",
    topic: "무엇을 만들고 싶으신가요?",
    audience: "누구를 위한 콘텐츠인가요?",
    tone: "원하는 말투와 분위기",
    length: "분량",
    extra: "추가 요청사항 (선택)",
    extraPlaceholder: "예: 실제 사례 포함, 표로 정리, SEO 고려",
    choose: "선택하세요",
    topics: ["블로그 글 작성", "유튜브 영상 기획", "SNS 게시글 작성", "상품 소개 및 광고 문구", "이메일 작성", "학습 자료 만들기", "사업 아이디어 구상"],
    audiences: ["일반 독자", "초보자", "전문가", "잠재 고객", "학생"],
    tones: ["전문적이고 신뢰감 있게", "친근하고 자연스럽게", "쉽고 재미있게", "설득력 있고 간결하게", "차분하고 정중하게"],
    lengths: ["짧게 (약 500자)", "보통 (약 1,500자)", "자세하게 (약 3,000자)", "항목별로 충분히 상세하게"],
    output: "완성된 프롬프트",
    copy: "프롬프트 복사",
    copied: "복사 완료!",
    hint: "복사한 프롬프트를 ChatGPT, Claude, Gemini 등 원하는 AI에 붙여 넣으세요.",
    role: "역할",
    roleText: "당신은 해당 분야의 전문성과 실무 경험을 갖춘 콘텐츠 전문가입니다.",
    task: "작업",
    audienceLabel: "대상",
    toneLabel: "스타일",
    lengthLabel: "분량",
    extraLabel: "추가 조건",
    defaultExtra: "내용을 논리적으로 구성하고, 구체적인 예시를 포함해 주세요.",
    nav: "AI 미니 도구",
  },
  en: {
    eyebrow: "AIFIND MINI TOOLS",
    title: "AI Prompt Generator",
    description: "Choose a few options and create a ready-to-use prompt for your favorite AI assistant.",
    topic: "What would you like to create?",
    audience: "Who is it for?",
    tone: "Tone and style",
    length: "Length",
    extra: "Additional instructions (optional)",
    extraPlaceholder: "e.g. Include real examples, use a table, consider SEO",
    choose: "Choose an option",
    topics: ["Write a blog post", "Plan a YouTube video", "Create a social media post", "Write product or ad copy", "Draft an email", "Create learning materials", "Develop a business idea"],
    audiences: ["General readers", "Beginners", "Industry professionals", "Potential customers", "Students"],
    tones: ["Professional and trustworthy", "Friendly and conversational", "Simple and engaging", "Persuasive and concise", "Calm and respectful"],
    lengths: ["Short (about 300 words)", "Medium (about 700 words)", "Detailed (about 1,500 words)", "Thorough, with detailed sections"],
    output: "Your generated prompt",
    copy: "Copy prompt",
    copied: "Copied!",
    hint: "Paste your prompt into ChatGPT, Claude, Gemini, or another AI assistant.",
    role: "Role",
    roleText: "You are an experienced subject-matter expert and professional content creator.",
    task: "Task",
    audienceLabel: "Audience",
    toneLabel: "Style",
    lengthLabel: "Length",
    extraLabel: "Additional instructions",
    defaultExtra: "Organize the response logically and include specific, useful examples.",
    nav: "AI Mini Tools",
  },
};

export function PromptGenerator({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [topic, setTopic] = useState("");
  const [audience, setAudience] = useState("");
  const [tone, setTone] = useState("");
  const [length, setLength] = useState("");
  const [extra, setExtra] = useState("");
  const [copied, setCopied] = useState(false);

  const prompt = [
    t.roleText,
    "",
    `${t.task}: ${topic || t.topics[0]}`,
    `${t.audienceLabel}: ${audience || t.audiences[0]}`,
    `${t.toneLabel}: ${tone || t.tones[0]}`,
    `${t.lengthLabel}: ${length || t.lengths[1]}`,
    `${t.extraLabel}: ${extra.trim() || t.defaultExtra}`,
    "",
    locale === "ko"
      ? "위 조건을 모두 반영해 완성도 높은 결과물을 작성해 주세요. 필요한 경우 제목과 소제목을 사용하고, 사실과 추측을 구분해 주세요."
      : "Follow all the requirements above and produce a polished result. Use clear headings where helpful, and distinguish facts from assumptions.",
  ].join("\n");

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const area = document.createElement("textarea");
      area.value = prompt;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  }

  return (
    <div className="container mx-auto max-w-5xl px-4 py-10 sm:py-14">
      <div className="mx-auto mb-8 max-w-3xl text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold text-muted-foreground"><Sparkles className="size-3.5" />{t.eyebrow}</div>
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{t.title}</h1>
        <p className="mt-3 text-muted-foreground">{t.description}</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{locale === "ko" ? "조건 설정" : "Customize your prompt"}</CardTitle>
            <CardDescription>{locale === "ko" ? "원하는 항목을 선택하거나 직접 입력하세요." : "Select your preferences or add your own instructions."}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2"><Label>{t.topic}</Label><Select value={topic} onValueChange={setTopic}><SelectTrigger><SelectValue placeholder={t.choose} /></SelectTrigger><SelectContent>{t.topics.map((v) => <SelectItem key={v} value={v}>{v}</SelectItem>)}</SelectContent></Select></div>
            <div className="space-y-2"><Label>{t.audience}</Label><Select value={audience} onValueChange={setAudience}><SelectTrigger><SelectValue placeholder={t.choose} /></SelectTrigger><SelectContent>{t.audiences.map((v) => <SelectItem key={v} value={v}>{v}</SelectItem>)}</SelectContent></Select></div>
            <div className="space-y-2"><Label>{t.tone}</Label><Select value={tone} onValueChange={setTone}><SelectTrigger><SelectValue placeholder={t.choose} /></SelectTrigger><SelectContent>{t.tones.map((v) => <SelectItem key={v} value={v}>{v}</SelectItem>)}</SelectContent></Select></div>
            <div className="space-y-2"><Label>{t.length}</Label><Select value={length} onValueChange={setLength}><SelectTrigger><SelectValue placeholder={t.choose} /></SelectTrigger><SelectContent>{t.lengths.map((v) => <SelectItem key={v} value={v}>{v}</SelectItem>)}</SelectContent></Select></div>
            <div className="space-y-2"><Label>{t.extra}</Label><Textarea value={extra} onChange={(e) => setExtra(e.target.value)} placeholder={t.extraPlaceholder} rows={3} /></div>
          </CardContent>
        </Card>
        <Card className="flex flex-col">
          <CardHeader><CardTitle>{t.output}</CardTitle><CardDescription>{locale === "ko" ? "선택한 조건이 자동으로 반영됩니다." : "Your selections are combined automatically."}</CardDescription></CardHeader>
          <CardContent className="flex flex-1 flex-col gap-4">
            <Textarea readOnly value={prompt} className="min-h-[320px] flex-1 resize-y bg-muted/40 leading-7" />
            <Button onClick={copyPrompt} className="w-full gap-2">{copied ? <Check className="size-4" /> : <Copy className="size-4" />}{copied ? t.copied : t.copy}</Button>
            <p className="text-xs leading-5 text-muted-foreground">{t.hint}</p>
          </CardContent>
        </Card>
      </div>
      <div className="mt-8 text-center text-sm text-muted-foreground">{locale === "ko" ? "무료로 이용할 수 있으며, 입력한 내용은 별도 서버로 전송되지 않습니다." : "Free to use. Your input is processed in your browser and is not sent to a server."}</div>
    </div>
  );
}
