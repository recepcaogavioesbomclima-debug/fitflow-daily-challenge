import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { TrendingDown, TrendingUp, Trophy, Flame } from "lucide-react";
import { AppShell, PageHeader } from "@/components/fit/AppShell";

export const Route = createFileRoute("/progresso")({
  head: () => ({ meta: [
    { title: "Progresso — FIT AI" },
    { name: "description", content: "Acompanhe sua evolução de peso, medidas e desempenho." },
    { property: "og:title", content: "Progresso — FIT AI" },
    { property: "og:description", content: "Acompanhe sua evolução de peso, medidas e desempenho." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ProgressoPage,
});

const periods = {
  Semana: { labels: ["S", "T", "Q", "Q", "S", "S", "D"], values: [45, 30, 60, 0, 50, 75, 20] },
  Mês: { labels: ["S1", "S2", "S3", "S4"], values: [180, 210, 160, 240] },
  Ano: { labels: ["J", "F", "M", "A", "M", "J"], values: [700, 820, 760, 900, 950, 1010] },
} as const;
type Period = keyof typeof periods;

const measures = [
  { label: "Peso", value: "72,4 kg", diff: "-1,8 kg", down: true },
  { label: "Gordura", value: "18,2%", diff: "-1,1%", down: true },
  { label: "Massa magra", value: "59,2 kg", diff: "+0,9 kg", down: false },
  { label: "Cintura", value: "81 cm", diff: "-2 cm", down: true },
];
const records = [
  { name: "Agachamento", value: "80 kg" },
  { name: "Supino", value: "62 kg" },
  { name: "Prancha", value: "2 min 10 s" },
];

function ProgressoPage() {
  const [period, setPeriod] = useState<Period>("Semana");
  const d = periods[period];
  const max = Math.max(...d.values, 1);
  const total = (d.values as readonly number[]).reduce((a, b) => a + b, 0);
  return (
    <AppShell>
      <PageHeader title="Progresso" back />
      <div className="grid grid-cols-3 gap-1 rounded-full bg-surface p-1">
        {(Object.keys(periods) as Period[]).map((p) => (
          <button key={p} onClick={() => setPeriod(p)} className={`rounded-full py-2 text-sm font-medium ${p === period ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>{p}</button>
        ))}
      </div>

      <section className="mt-4 rounded-3xl bg-surface p-5">
        <p className="text-sm text-muted-foreground">Minutos de treino</p>
        <p className="text-3xl font-bold">{total} min</p>
        <div className="mt-4 flex h-36 items-end gap-2">
          {d.values.map((v, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-2">
              <div className="w-full rounded-t-lg bg-primary transition-all" style={{ height: `${(v / max) * 100}%`, minHeight: 4, opacity: v ? 1 : 0.25 }} />
              <span className="text-[11px] text-muted-foreground">{d.labels[i]}</span>
            </div>
          ))}
        </div>
      </section>

      <h2 className="mt-7 text-lg font-semibold">Medidas corporais</h2>
      <div className="mt-3 grid grid-cols-2 gap-3">
        {measures.map((m) => (
          <div key={m.label} className="rounded-2xl border border-border p-4">
            <p className="text-xs text-muted-foreground">{m.label}</p>
            <p className="text-lg font-semibold">{m.value}</p>
            <p className="mt-1 flex items-center gap-1 text-xs font-medium text-primary">{m.down ? <TrendingDown className="size-3.5" /> : <TrendingUp className="size-3.5" />}{m.diff} no mês</p>
          </div>
        ))}
      </div>

      <section className="mt-6 flex items-center gap-4 rounded-3xl p-5 text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>
        <Flame className="size-10 shrink-0" />
        <div><p className="text-2xl font-bold">12 dias</p><p className="text-sm opacity-90">Sequência de treinos seguidos</p></div>
      </section>

      <h2 className="mt-7 text-lg font-semibold">Recordes pessoais</h2>
      <ul className="mt-3 space-y-2">
        {records.map((r) => (
          <li key={r.name} className="flex items-center gap-3 rounded-2xl bg-surface p-3">
            <span className="flex size-10 items-center justify-center rounded-full bg-primary-soft text-primary"><Trophy className="size-5" /></span>
            <span className="flex-1 font-medium">{r.name}</span>
            <span className="font-semibold text-primary">{r.value}</span>
          </li>
        ))}
      </ul>
    </AppShell>
  );
}
