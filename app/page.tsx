import { Header } from "@/components/Header";
import { LogoMark } from "@/components/LogoMark";
import { ClockIcon, DownloadIcon, LayersIcon, SparkIcon } from "@/components/Icons";
import { APP_URL, FEATURES, GITHUB_URL, ORG_NAME } from "@/lib/site";

const ICONS = { layers: LayersIcon, download: DownloadIcon, clock: ClockIcon } as const;

const wrap = "mx-auto w-full max-w-[1120px]";
const section = "px-5 py-16 md:px-10 md:py-24";
const primaryBtn =
  "rounded-xl bg-purple-400 px-6 py-3.5 text-sm font-semibold transition-colors hover:bg-purple-500";
const secondaryBtn =
  "rounded-xl border border-line bg-card px-6 py-3.5 text-sm font-semibold transition-colors hover:bg-white/10";

// Fill 14%, stroke 40%, always with its word (design system: ModelFitBadge).
const FIT = {
  optimal: { label: "Optimal", cls: "bg-fit-optimal/14 border-fit-optimal/40 text-fit-optimal" },
  possible: { label: "Possible", cls: "bg-fit-possible/14 border-fit-possible/40 text-fit-possible" },
  not: { label: "Not recommended", cls: "bg-fit-not-recommended/14 border-fit-not-recommended/40 text-fit-not-recommended" },
} as const;

function FitBadge({ fit }: { fit: keyof typeof FIT }) {
  return (
    <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-[5px] text-[11.5px] font-semibold ${FIT[fit].cls}`}>
      <span aria-hidden="true" className="h-[7px] w-[7px] rounded-full bg-current" />
      {FIT[fit].label}
    </span>
  );
}

function Overline({ children }: { children: React.ReactNode }) {
  return <p className="text-[11px] font-semibold tracking-wider text-purple-200 uppercase">{children}</p>;
}

const MODELS = [
  { name: "Gemma 3 1B", meta: "GGUF · 0.8 GB", fit: "optimal", reason: "Fits comfortably in memory." },
  { name: "Qwen2.5 7B Instruct", meta: "GGUF · 4.7 GB", fit: "possible", reason: "Runs, but slower on this phone." },
  { name: "Llama 3.1 70B", meta: "GGUF · 40 GB", fit: "not", reason: "Needs more memory than this phone has." },
] as const;

function AppPreview() {
  return (
    <figure
      className="overflow-hidden rounded-2xl border border-line bg-main md:grid md:grid-cols-[200px_1fr]"
      aria-label="Example conversation in Multi-AI"
    >
      {/* Sidebar */}
      <div aria-hidden="true" className="hidden flex-col gap-3 bg-sidebar p-3.5 md:flex">
        <div className="flex items-center gap-2.5 px-1 pt-1">
          <span className="text-purple-200"><SparkIcon /></span>
          <span className="text-base font-semibold">Multi-AI</span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-[13px] font-semibold">
          <span className="rounded-[10px] bg-card py-2 text-center">Chat</span>
          <span className="rounded-[10px] py-2 text-center text-white/54">Code</span>
        </div>
        <span className="rounded-xl bg-card py-3 text-center text-[13px] font-semibold">+ New Chat</span>
        <ul className="flex flex-col gap-0.5 text-[13px]">
          <li className="rounded-[10px] bg-card px-3 py-2">How a transformer works</li>
          <li className="rounded-[10px] px-3 py-2 text-white/70">Trip packing list</li>
          <li className="rounded-[10px] px-3 py-2 text-white/70">Summarise my notes</li>
        </ul>
      </div>

      {/* Conversation */}
      <div className="flex min-w-0 flex-col">
        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
          <span className="text-base font-semibold">Qwen2.5 7B Instruct</span>
          <FitBadge fit="possible" />
        </div>
        <div className="flex flex-col gap-5 p-5">
          <div className="flex justify-end">
            <p className="max-w-[300px] rounded-[18px] bg-purple-400 px-4 py-2.5 text-sm leading-[1.4]">
              Explain how a transformer model works.
            </p>
          </div>
          <div className="flex gap-3">
            <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full bg-purple-700">
              <SparkIcon size={16} />
            </span>
            <div className="flex flex-col gap-1">
              <p className="text-[13px] font-semibold text-white/70">Qwen2.5 7B Instruct</p>
              <p className="text-sm leading-normal">
                A transformer reads every word at once and uses attention to weigh which words matter most to each
                other.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-auto flex flex-col items-center gap-2 px-5 pb-4">
          <div className="flex w-full items-center justify-between rounded-[28px] border border-line bg-card py-2 pr-2 pl-5">
            <span className="text-sm text-white/38">Send a message</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-purple-400">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </span>
          </div>
          <p className="text-xs text-white/38">LLMs can make mistakes. Verify important information.</p>
        </div>
      </div>
    </figure>
  );
}

export default function Home() {
  return (
    <div id="top">
      <Header />

      <main id="main">
        {/* Hero */}
        <section className="px-5 pt-14 pb-16 md:px-10 md:pt-24 md:pb-24">
          <div className={`${wrap} flex flex-col items-center gap-12`}>
            <div className="flex max-w-[720px] flex-col items-center gap-6 text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1.5 text-[11.5px] font-semibold text-white/70">
                <span className="text-purple-200"><SparkIcon size={14} /></span>
                On-device AI
              </span>
              <h1 className="text-[40px] leading-[1.1] font-bold md:text-[56px]">AI that runs on your phone</h1>
              <p className="max-w-[560px] text-base leading-relaxed text-white/70 md:text-lg">
                Multi-AI runs language models directly on your phone, across three inference tiers, so you chat with the
                model your hardware fits best.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <a href={APP_URL} className={primaryBtn}>Get the app</a>
                <a href={GITHUB_URL} rel="noopener noreferrer" className={secondaryBtn}>View on GitHub</a>
              </div>
              <p className="text-[13px] text-white/54">Built by {ORG_NAME}</p>
            </div>
            <div className="w-full max-w-[880px]">
              <AppPreview />
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className={`${section} bg-sidebar`}>
          <div className={`${wrap} flex flex-col gap-12`}>
            <div className="flex max-w-[640px] flex-col gap-3">
              <Overline>Why Multi-AI</Overline>
              <h2 className="text-[28px] leading-tight font-bold md:text-[32px]">One app, every kind of model</h2>
              <p className="text-base leading-relaxed text-white/70">Three things Multi-AI handles so you don&apos;t have to.</p>
            </div>
            <ul className="grid gap-4 md:grid-cols-3 md:gap-6">
              {FEATURES.map((f) => {
                const Icon = ICONS[f.icon];
                return (
                  <li key={f.id} id={f.id} className="flex flex-col gap-5 rounded-2xl border border-line bg-card p-6">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-purple-200">
                      <Icon />
                    </span>
                    <div className="flex flex-col gap-2">
                      <h3 className="text-base font-semibold">{f.title}</h3>
                      <p className="text-sm leading-normal text-white/70">{f.body}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Model fit */}
        <section id="models" className={section}>
          <div className={`${wrap} grid items-center gap-10 md:grid-cols-[1fr_1.1fr] md:gap-16`}>
            <div className="flex flex-col gap-3">
              <Overline>Model fit</Overline>
              <h2 className="text-[28px] leading-tight font-bold md:text-[32px]">Know before you download</h2>
              <p className="text-base leading-relaxed text-white/70">
                Every model carries a rating for your phone, with the reason one tap away. No guessing, and no
                gigabytes wasted on a model that won&apos;t run.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <ul className="flex flex-col gap-3">
                {MODELS.map((m) => (
                  <li key={m.name} className="flex flex-col gap-3 rounded-[14px] border border-line bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 flex-col gap-1">
                      <p className="text-sm font-semibold">{m.name}</p>
                      <p className="text-[13px] text-white/54">{m.meta} · {m.reason}</p>
                    </div>
                    <FitBadge fit={m.fit} />
                  </li>
                ))}
              </ul>
              <p className="text-xs text-white/38">Example ratings. Yours depend on your phone.</p>
            </div>
          </div>
        </section>

        {/* Quote */}
        <section id="about" className={`${section} bg-sidebar`}>
          <figure className={`${wrap} flex flex-col items-center gap-7 text-center`}>
            <blockquote className="max-w-[760px] text-[22px] leading-snug font-semibold md:text-[28px]">
              “AI should run where you are: on the device in your hand, using only the compute it needs.”
            </blockquote>
            <figcaption className="flex items-center gap-3">
              <span aria-hidden="true" className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-purple-700">
                <SparkIcon size={16} />
              </span>
              <span className="flex flex-col text-left">
                <span className="text-[13px] font-semibold">{ORG_NAME}</span>
                <span className="text-xs text-white/54">The team behind Multi-AI</span>
              </span>
            </figcaption>
          </figure>
        </section>

        {/* Call to action */}
        <section className={section}>
          <div className={`${wrap} flex flex-col gap-6 rounded-[28px] border border-line bg-card p-8 md:flex-row md:items-center md:justify-between md:p-12`}>
            <div className="flex flex-col gap-2">
              <h2 className="text-[28px] leading-tight font-bold md:text-[32px]">Run your first model on-device</h2>
              <p className="text-base text-white/70">Get Multi-AI and pick a model that fits your phone.</p>
            </div>
            <a href={APP_URL} className={`${primaryBtn} shrink-0 self-start`}>Get the app</a>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-sidebar px-5 py-6 md:px-10 md:py-8">
        <div className={`${wrap} flex flex-col gap-3 md:flex-row md:items-center md:justify-between`}>
          <div className="flex items-center gap-2.5">
            <LogoMark />
            <span className="text-base font-semibold">Multi-AI</span>
          </div>
          <p className="text-[13px] text-white/54">© 2026 {ORG_NAME}</p>
        </div>
      </footer>
    </div>
  );
}
