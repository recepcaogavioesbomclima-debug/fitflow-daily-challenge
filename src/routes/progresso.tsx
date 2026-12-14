import { createFileRoute } from "@tanstack/react-router";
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

function ProgressoPage() {
  return (
    <AppShell>
      <PageHeader title="Progresso" back />
      <div className="rounded-3xl bg-primary-soft p-6 text-center">
        <p className="font-semibold">Acompanhe sua evolução de peso, medidas e desempenho.</p>
        <p className="mt-2 text-sm text-muted-foreground">Esta área está sendo preparada.</p>
      </div>
    </AppShell>
  );
}
