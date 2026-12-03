import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BarChart3, FileText, GraduationCap, MessagesSquare, Target } from "lucide-react";
import { benchmarks as b } from "@/data/workforceBenchmarks";
import { usePersisted } from "@/hooks/use-persisted";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ReturnHer AI — Career Comeback Coach for Women" },
      { name: "description", content: "Restart your career after a break with a readiness score, gap-reframed resume, mock interviews and a 90-day plan." },
      { property: "og:title", content: "ReturnHer AI — Career Comeback Coach for Women" },
      { property: "og:description", content: "Your break is a chapter, not a gap. Plan your comeback with data-backed tools." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const tools = [
  { to: "/gap-analyzer", icon: Target, title: "Career Gap Analyzer", text: "Get your Comeback Readiness Score and a personalised 90-day plan." },
  { to: "/resume", icon: FileText, title: "AI Resume Rebuilder", text: "Turn your break into strengths with a live, print-ready resume." },
  { to: "/interview", icon: MessagesSquare, title: "Mock Interview Simulator", text: "Practise with a timer and get instant feedback on every answer." },
  { to: "/skills", icon: GraduationCap, title: "Skills & Returnship Roadmap", text: "See your skill match and the courses that close the gap." },
  { to: "/data-lab", icon: BarChart3, title: "Women Workforce Data Lab", text: "Explore state-wise participation and global STEM trends." },
] as const;

function Index() {
  const [result] = usePersisted<{ score: number } | null>("gap-result", null);
  const [plan] = usePersisted<string[]>("plan-done", []);
  const [skills] = usePersisted<string[]>("skills-have", []);
  const stats = [
    { v: `${b.womenSeekingReturnMillions}M`, l: "women in India on a break, seeking to return" },
    { v: `${b.wantToRejoinPct}%`, l: "of women on a break want to rejoin" },
    { v: `${b.avgBreakYears} yrs`, l: "average career break length" },
    { v: `${b.barriers.network}%`, l: "say a weak network is their top barrier" },
  ];
  return (
    <div>
      <section className="bg-hero">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:py-24">
          <div>
            <p className="inline-flex rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">Career Comeback Coach for Women</p>
            <h1 className="mt-5 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
              Your break is a chapter,<br /><span className="bg-brand bg-clip-text text-transparent">not a gap.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Whether you paused for children, caregiving, health, relocation or study, ReturnHer AI helps you measure your readiness, reframe your story and walk into interviews with confidence.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/gap-analyzer" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-elegant transition hover:opacity-90">
                Check my readiness <ArrowRight className="size-4" />
              </Link>
              <Link to="/resume" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 font-semibold transition hover:bg-secondary">
                Rebuild my resume
              </Link>
            </div>
          </div>
          <div className="rounded-3xl border border-border bg-card/80 p-6 shadow-elegant backdrop-blur">
            <h2 className="font-display text-2xl font-semibold">Your comeback at a glance</h2>
            <div className="mt-5 space-y-4">
              <Progress label="Comeback Readiness Score" value={result?.score ?? 0} empty={!result} cta="Take the assessment" to="/gap-analyzer" />
              <Progress label="90-day plan completed" value={Math.round((plan.length / 12) * 100)} empty={plan.length === 0} cta="Start your plan" to="/gap-analyzer" />
              <Progress label="Skills you’ve marked" value={Math.min(100, skills.length * 10)} empty={skills.length === 0} cta="Map your skills" to="/skills" suffix={`${skills.length} skills`} />
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 sm:px-6 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.l} className="rounded-2xl border border-border bg-card p-5">
            <p className="font-display text-3xl font-bold text-primary">{s.v}</p>
            <p className="mt-1 text-sm text-muted-foreground">{s.l}</p>
          </div>
        ))}
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl font-bold">Five tools for your return</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((t) => (
            <Link key={t.to} to={t.to} className="group rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:shadow-elegant">
              <span className="grid size-11 place-items-center rounded-xl bg-secondary text-primary"><t.icon className="size-5" /></span>
              <h3 className="mt-4 text-lg font-semibold">{t.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{t.text}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent">Open <ArrowRight className="size-4 transition group-hover:translate-x-1" /></span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function Progress({ label, value, empty, cta, to, suffix }: { label: string; value: number; empty: boolean; cta: string; to: "/gap-analyzer" | "/skills"; suffix?: string }) {
  return (
    <div className="rounded-2xl bg-secondary/60 p-4">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">{label}</span>
        {empty ? <Link to={to} className="font-semibold text-accent">{cta} →</Link> : <span className="font-bold text-primary">{suffix ?? `${value}%`}</span>}
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-background">
        <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
