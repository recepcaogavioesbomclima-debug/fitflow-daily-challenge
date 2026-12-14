import { createFileRoute } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/fit/AppShell";

export const Route = createFileRoute("/perfil")({
  head: () => ({ meta: [
    { title: "Perfil — FIT AI" },
    { name: "description", content: "Seus dados, metas e preferências." },
    { property: "og:title", content: "Perfil — FIT AI" },
    { property: "og:description", content: "Seus dados, metas e preferências." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: PerfilPage,
});

function PerfilPage() {
  return (
    <AppShell>
      <PageHeader title="Perfil" back />
      <div className="rounded-3xl bg-primary-soft p-6 text-center">
        <p className="font-semibold">Seus dados, metas e preferências.</p>
        <p className="mt-2 text-sm text-muted-foreground">Esta área está sendo preparada.</p>
      </div>
    </AppShell>
  );
}
