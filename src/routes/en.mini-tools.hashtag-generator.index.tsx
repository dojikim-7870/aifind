import { createFileRoute } from "@tanstack/react-router";
import { HashtagGenerator } from "@/components/content-mini-generators";
export const Route = createFileRoute("/en/mini-tools/hashtag-generator/")({ head: () => ({ meta: [{ title: "Hashtag Mixer | AIFind" }, { name: "description", content: "Create hashtag combinations for your post topic and platform." }] }), component: () => <HashtagGenerator locale="en" /> });
