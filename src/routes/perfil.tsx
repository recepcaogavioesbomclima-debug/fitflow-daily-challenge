import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Target, Bell, Ruler, Shield, HelpCircle, LogOut, ChevronRight, Dumbbell, Flame, CalendarCheck } from "lucide-react";
import { AppShell, PageHeader } from "@/components/fit/AppShell";

export const Route = createFileRoute("/perfil")({
  head: () => ({ meta: [
    { title: "Perfil — FIT AI" },
    { name: "description", content: "Seus dados, metas e preferências no FIT AI." },
    { property: "og:title", content: "Perfil — FIT AI" },
    { property: "og:description", content: "Seus dados, metas e preferências no FIT AI." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: PerfilPage,
});

const goals = ["Perder peso", "Ganhar massa", "Condicionamento"];
const menu = [
  { icon: Ruler, label: "Dados corporais" },
  { icon: Shield, label: "Privacidade e segurança" },
  { icon: HelpCircle, label: "Ajuda e suporte" },
];

function PerfilPage() {
  const [goal, setGoal] = useState("Ganhar massa");
  const [notify, setNotify] = useState(true);
  return (
    <AppShell>
      <PageHeader title="Perfil" back />
      <section className="flex flex-col items-center text-center">
        <div className="flex size-24 items-center justify-center rounded-full text-3xl font-bold text-primary-foreground shadow-lg shadow-primary/30" style={{ background: "var(--gradient-primary)" }}>MS</div>
        <p className="mt-3 text-xl font-semibold">Marina Souza</p>
        <p className="text-sm text-muted-foreground">Aluna desde mar/2026 • Plano Premium</p>
        <p className="mt-1 text-xs text-muted-foreground">Personal: Rafael Lima</p>
      </section>

      <section className="mt-5 grid grid-cols-3 gap-2">
        {[{ i: Dumbbell, v: "48", l: "Treinos" }, { i: Flame, v: "14,2k", l: "Calorias" }, { i: CalendarCheck, v: "12", l: "Dias seguidos" }].map(({ i: I, v, l }) => (
          <div key={l} className="flex flex-col items-center rounded-2xl bg-surface py-3"><I className="mb-1 size-5 text-primary" /><span className="font-semibold">{v}</span><span className="text-[11px] text-muted-foreground">{l}</span></div>
        ))}
      </section>

      <h2 className="mt-7 flex items-center gap-2 text-lg font-semibold"><Target className="size-5 text-primary" /> Meu objetivo</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {goals.map((g) => (
          <button key={g} onClick={() => setGoal(g)} className={`rounded-full px-4 py-2 text-sm font-medium ${g === goal ? "bg-primary text-primary-foreground" : "bg-surface"}`}>{g}</button>
        ))}
      </div>

      <ul className="mt-7 divide-y divide-border overflow-hidden rounded-2xl border border-border">
        <li className="flex items-center gap-3 p-4">
          <Bell className="size-5 text-primary" /><span className="flex-1 font-medium">Lembretes de treino</span>
          <button role="switch" aria-checked={notify} aria-label="Lembretes de treino" onClick={() => setNotify(!notify)} className={`relative h-6 w-11 rounded-full transition-colors ${notify ? "bg-primary" : "bg-border"}`}>
            <span className={`absolute top-0.5 size-5 rounded-full bg-background shadow transition-all ${notify ? "left-5.5" : "left-0.5"}`} />
          </button>
        </li>
        {menu.map(({ icon: I, label }) => (
          <li key={label}><button className="flex w-full items-center gap-3 p-4 text-left hover:bg-surface"><I className="size-5 text-primary" /><span className="flex-1 font-medium">{label}</span><ChevronRight className="size-5 text-muted-foreground" /></button></li>
        ))}
      </ul>

      <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-surface py-3 font-semibold text-destructive"><LogOut className="size-5" /> Sair</button>
    </AppShell>
  );
}
