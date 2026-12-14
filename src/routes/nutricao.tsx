import { createFileRoute } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/fit/AppShell";

export const Route = createFileRoute("/nutricao")({
  head: () => ({ meta: [
    { title: "Nutrição — FIT AI" },
    { name: "description", content: "Seu plano alimentar e metas de macronutrientes." },
    { property: "og:title", content: "Nutrição — FIT AI" },
    { property: "og:description", content: "Seu plano alimentar e metas de macronutrientes." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: NutricaoPage,
});

function NutricaoPage() {
  return (
    <AppShell>
      <PageHeader title="Nutrição" back />
      <div className="rounded-3xl bg-primary-soft p-6 text-center">
        <p className="font-semibold">Seu plano alimentar e metas de macronutrientes.</p>
        <p className="mt-2 text-sm text-muted-foreground">Esta área está sendo preparada.</p>
      </div>
    </AppShell>
  );
}
