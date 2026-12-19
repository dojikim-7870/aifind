import { useMemo, useState } from "react";
import { Copy, RotateCcw, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Locale = "ko" | "en";

const choices = {
  ko: {
    title: "AI 프롬프트 생성기",
    subtitle: "몇 가지 조건을 선택하면 바로 사용할 수 있는 프롬프트를 만들어 드립니다.",
    topic: "무엇을 만들고 싶으신가요?",
    topicPlaceholder: "예: 초보자를 위한 스마트스토어 창업 가이드",
    task: "작업 유형",
    tasks: ["블로그 글 작성", "유튜브 영상 기획", "SNS 게시글 작성", "상품 소개 및 홍보", "이메일 작성", "학습 및 요약", "아이디어 발상", "업무 자동화"],
    audience: "대상 독자",
    audiences: ["일반 독자", "초보자", "전문가", "잠재 고객", "학생 및 학습자", "직장인 및 실무자"],
    tone: "말투와 분위기",
    tones: ["전문적이고 신뢰감 있게", "쉽고 친절하게", "친근하고 자연스럽게", "설득력 있고 적극적으로", "재미있고 재치 있게", "간결하고 핵심적으로"],
    length: "분량",
    lengths: ["짧게 (약 500자)", "보통 (약 1,500자)", "자세하게 (약 3,000자)", "필요한 만큼 충분히"],
    format: "결과 형식",
    formats: ["제목과 소제목이 있는 글", "단계별 번호 목록", "표와 요약", "체크리스트", "대화형 설명"],
    extra: "추가 요청사항 (선택)",
    extraPlaceholder: "예: 실제 사례 2개와 실행 팁을 포함해 주세요.",
    preview: "완성된 프롬프트",
    copy: "프롬프트 복사",
    copied: "복사 완료!",
    reset: "초기화",
    note: "이 도구는 선택한 조건을 조합해 프롬프트를 만듭니다. 실제 AI 답변을 생성하지 않으며, 복사한 프롬프트를 ChatGPT·Claude 등 원하는 AI에 붙여 넣어 사용하세요.",
    required: "먼저 만들고 싶은 주제나 내용을 입력해 주세요.",
    promptIntro: "당신은 해당 분야의 경험이 풍부한 전문 콘텐츠 제작자이자 실무 전문가입니다. 아래 요구사항을 정확히 이해하고 결과물을 작성해 주세요.",
    promptTask: "작업 유형",
    promptTopic: "주제 및 핵심 내용",
    promptAudience: "대상",
    promptTone: "말투와 분위기",
    promptLength: "분량",
    promptFormat: "결과 형식",
    promptExtra: "추가 요청사항",
    promptRules: "작성 시 다음 사항을 지켜 주세요:\n1. 내용은 정확하고 구체적으로 작성하세요.\n2. 어려운 용어는 대상 독자의 수준에 맞게 설명하세요.\n3. 불확실한 정보는 사실처럼 단정하지 마세요.\n4. 바로 활용할 수 있는 실용적인 결과물을 제공하세요.\n5. 요구사항이 부족하면 먼저 필요한 질문을 하세요.",
  },
  en: {
    title: "AI Prompt Builder",
    subtitle: "Choose a few options and create a ready-to-use prompt in seconds.",
    topic: "What would you like to create?",
    topicPlaceholder: "e.g. A beginner's guide to starting an online store",
    task: "Task type",
    tasks: ["Write a blog post", "Plan a YouTube video", "Create a social media post", "Product description and promotion", "Write an email", "Learn and summarize", "Brainstorm ideas", "Automate a workflow"],
    audience: "Target audience",
    audiences: ["General readers", "Beginners", "Professionals", "Potential customers", "Students and learners", "Office workers and teams"],
    tone: "Tone and style",
    tones: ["Professional and trustworthy", "Simple and friendly", "Casual and natural", "Persuasive and confident", "Fun and witty", "Concise and focused"],
    length: "Length",
    lengths: ["Short (about 300 words)", "Medium (about 800 words)", "Detailed (about 1,500 words)", "As detailed as needed"],
    format: "Output format",
    formats: ["Article with headings", "Numbered step-by-step list", "Table and summary", "Checklist", "Conversational explanation"],
    extra: "Additional instructions (optional)",
    extraPlaceholder: "e.g. Include two real-world examples and actionable tips.",
    preview: "Your generated prompt",
    copy: "Copy prompt",
    copied: "Copied!",
    reset: "Reset",
    note: "This tool combines your selections into a prompt; it does not generate an AI response. Paste the copied prompt into ChatGPT, Claude, or another AI assistant.",
    required: "Please enter a topic or describe what you want to create first.",
    promptIntro: "You are an experienced content creator and subject-matter professional. Carefully follow the requirements below and produce a high-quality result.",
    promptTask: "Task type",
    promptTopic: "Topic and key details",
    promptAudience: "Target audience",
    promptTone: "Tone and style",
    promptLength: "Length",
    promptFormat: "Output format",
    promptExtra: "Additional instructions",
    promptRules: "Please follow these guidelines:\n1. Be accurate, specific, and practical.\n2. Explain complex terms at the audience's level.\n3. Do not present uncertain information as fact.\n4. Provide an output that can be used right away.\n5. Ask clarifying questions first if essential information is missing.",
  },
} as const;

export function PromptBuilder({ locale }: { locale: Locale }) {
  const t = choices[locale];
  const [topic, setTopic] = useState("");
  const [task, setTask] = useState<string>(t.tasks[0]);
  const [audience, setAudience] = useState<string>(t.audiences[0]);
  const [tone, setTone] = useState<string>(t.tones[0]);
  const [length, setLength] = useState<string>(t.lengths[1]);
  const [format, setFormat] = useState<string>(t.formats[0]);
  const [extra, setExtra] = useState("");
  const [copied, setCopied] = useState(false);

  const prompt = useMemo(() => [
    t.promptIntro,
    "",
    `${t.promptTask}: ${task}`,
    `${t.promptTopic}: ${topic.trim() || (locale === "ko" ? "사용자가 입력한 주제" : "The topic provided by the user")}`,
    `${t.promptAudience}: ${audience}`,
    `${t.promptTone}: ${tone}`,
    `${t.promptLength}: ${length}`,
    `${t.promptFormat}: ${format}`,
    extra.trim() ? `${t.promptExtra}: ${extra.trim()}` : "",
    "",
    t.promptRules,
  ].filter(Boolean).join("\n"), [t, task, topic, audience, tone, length, format, extra, locale]);

  const copyPrompt = async () => {
    if (!topic.trim()) {
      window.alert(t.required);
      return;
    }
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.alert(locale === "ko" ? "복사에 실패했습니다. 프롬프트를 직접 선택해 복사해 주세요." : "Copy failed. Please select and copy the prompt manually.");
    }
  };

  const reset = () => {
    setTopic("");
    setTask(t.tasks[0]);
    setAudience(t.audiences[0]);
    setTone(t.tones[0]);
    setLength(t.lengths[1]);
    setFormat(t.formats[0]);
    setExtra("");
    setCopied(false);
  };

  const fieldClass = "mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground shadow-sm outline-none transition focus:ring-2 focus:ring-ring";

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:py-14">
      <div className="mx-auto mb-8 max-w-3xl text-center">
        <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary"><Sparkles className="size-6" /></div>
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">{t.title}</h1>
        <p className="mt-3 text-base leading-7 text-muted-foreground">{t.subtitle}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>{locale === "ko" ? "조건 설정" : "Set your preferences"}</CardTitle>
            <CardDescription>{locale === "ko" ? "원하는 결과에 맞게 항목을 선택하세요." : "Customize the prompt to match your goal."}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div>
              <Label htmlFor="prompt-topic">{t.topic}</Label>
              <Input id="prompt-topic" className="mt-2 h-11" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder={t.topicPlaceholder} />
            </div>
            <div>
              <Label htmlFor="prompt-task">{t.task}</Label>
              <select id="prompt-task" className={fieldClass} value={task} onChange={(e) => setTask(e.target.value)}>{t.tasks.map((v) => <option key={v}>{v}</option>)}</select>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><Label htmlFor="prompt-audience">{t.audience}</Label><select id="prompt-audience" className={fieldClass} value={audience} onChange={(e) => setAudience(e.target.value)}>{t.audiences.map((v) => <option key={v}>{v}</option>)}</select></div>
              <div><Label htmlFor="prompt-tone">{t.tone}</Label><select id="prompt-tone" className={fieldClass} value={tone} onChange={(e) => setTone(e.target.value)}>{t.tones.map((v) => <option key={v}>{v}</option>)}</select></div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><Label htmlFor="prompt-length">{t.length}</Label><select id="prompt-length" className={fieldClass} value={length} onChange={(e) => setLength(e.target.value)}>{t.lengths.map((v) => <option key={v}>{v}</option>)}</select></div>
              <div><Label htmlFor="prompt-format">{t.format}</Label><select id="prompt-format" className={fieldClass} value={format} onChange={(e) => setFormat(e.target.value)}>{t.formats.map((v) => <option key={v}>{v}</option>)}</select></div>
            </div>
            <div><Label htmlFor="prompt-extra">{t.extra}</Label><Textarea id="prompt-extra" className="mt-2 min-h-24 resize-y" value={extra} onChange={(e) => setExtra(e.target.value)} placeholder={t.extraPlaceholder} /></div>
            <div className="flex flex-wrap gap-2">
              <Button onClick={copyPrompt} className="flex-1"><Copy className="mr-2 size-4" />{copied ? t.copied : t.copy}</Button>
              <Button type="button" variant="outline" onClick={reset}><RotateCcw className="mr-2 size-4" />{t.reset}</Button>
            </div>
          </CardContent>
        </Card>

        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>{t.preview}</CardTitle>
            <CardDescription>{locale === "ko" ? "선택한 조건이 아래 프롬프트에 자동 반영됩니다." : "Your selections are reflected in the prompt below."}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col">
            <div className="min-h-[420px] flex-1 whitespace-pre-wrap rounded-xl border border-border bg-muted/40 p-4 text-sm leading-7 text-foreground">{prompt}</div>
            <p className="mt-4 text-xs leading-5 text-muted-foreground">{t.note}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
