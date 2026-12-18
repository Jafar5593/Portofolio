import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Portfolio } from "@/components/portfolio";
import { cms } from "@/lib/cms";

async function PortfolioContent() {
  const [profiles, entries] = await Promise.all([
    cms.getEntries("profile"),
    cms.getEntries("projects"),
  ]);

  const profile = profiles.find((entry) => entry.data.status === "published");
  if (!profile) notFound();

  const projects = entries
    .filter((entry) => entry.data.status === "published")
    .sort((a, b) => b.data.date.localeCompare(a.data.date))
    .map((entry) => ({
      slug: entry.slug,
      title: entry.title,
      description: entry.data.description,
      image: entry.data.image,
      role: entry.data.role,
      category: entry.data.category,
      body: entry.body,
    }));

  return (
    <Portfolio
      profile={{
        title: profile.title,
        description: profile.data.description,
        role: profile.data.role,
        email: profile.data.email,
        location: profile.data.location,
        availability: profile.data.availability,
        body: profile.body,
      }}
      projects={projects}
    />
  );
}

export default function Home() {
  return (
    <Suspense fallback={<main className="mx-auto w-full max-w-[1440px] px-5 py-12 font-mono text-sm text-muted-foreground sm:px-8 lg:px-12">Loading portfolio…</main>}>
      <PortfolioContent />
    </Suspense>
  );
}
