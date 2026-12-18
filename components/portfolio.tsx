import Image from "next/image";
import Link from "next/link";
import { Content } from "v0-cms/react";

type Profile = {
  title: string;
  description: string;
  role: string;
  email: string;
  location: string;
  availability: "Available" | "Not available";
  body: string;
};

type Project = {
  slug: string;
  title: string;
  description: string;
  image?: string;
  role: string;
  category: string;
  body: string;
};

export function Portfolio({ profile, projects }: { profile: Profile; projects: Project[] }) {
  return (
    <main className="mx-auto w-full max-w-[1440px] px-5 pb-8 sm:px-8 lg:px-12">
      <header className="flex items-center justify-between border-b border-line py-5">
        <Link href="#top" className="flex items-center gap-3" aria-label={`${profile.title}, home`}>
          <span className="grid size-9 place-items-center rounded-full bg-accent font-mono text-sm font-semibold text-accent-foreground">
            {profile.title.trim().charAt(0)}
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-semibold tracking-tight">{profile.title}</span>
            <span className="mt-1 block font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
              {profile.role}
            </span>
          </span>
        </Link>
        <nav aria-label="Main navigation" className="flex items-center gap-5 text-sm sm:gap-8">
          <a className="nav-link" href="#work">Karya</a>
          <a className="nav-link hidden sm:inline" href="#about">Tentang</a>
          <a className="nav-link" href="#contact">Kontak</a>
          <span className="hidden items-center gap-2 font-mono text-[11px] text-muted-foreground md:flex">
            <span className={`size-2 rounded-full ${profile.availability === "Available" ? "bg-accent" : "bg-muted-foreground"}`} />
            {profile.availability === "Available" ? "TERBUKA UNTUK PROYEK" : "SEDANG PENUH"}
          </span>
        </nav>
      </header>

      <section id="top" className="grid gap-10 py-20 sm:py-28 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-16 lg:py-36">
        <div>
          <p className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
            <span className="h-px w-8 bg-accent" /> Desainer digital independen · {profile.location}
          </p>
          <h1 className="max-w-4xl text-balance text-5xl font-medium leading-[1.05] tracking-[-0.065em] sm:text-7xl lg:text-[6.5rem]">
            Merancang hal digital yang <span className="text-accent">terasa</span> manusiawi.
          </h1>
        </div>
        <div className="max-w-md lg:justify-self-end">
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
            {profile.description}
          </p>
          <a href="#work" className="mt-8 inline-flex items-center gap-3 rounded-full border border-line px-5 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent">
            Jelajahi karya <span aria-hidden="true">↘</span>
          </a>
        </div>
      </section>

      <section id="work" className="scroll-mt-8">
        <div className="mb-5 flex items-end justify-between border-b border-line pb-4">
          <div>
            <p className="eyebrow">Pilihan karya</p>
            <h2 className="mt-2 text-2xl font-medium tracking-tight sm:text-3xl">Ide yang menjadi pengalaman.</h2>
          </div>
          <span className="hidden font-mono text-xs text-muted-foreground sm:block">({String(projects.length).padStart(2, "0")})</span>
        </div>
        <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article key={project.slug} className={`group ${index === 0 ? "sm:col-span-2 lg:col-span-1" : ""}`}>
              <div className="image-frame relative aspect-[4/3] overflow-hidden rounded-sm bg-panel">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={`Visual proyek ${project.title}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                  />
                ) : (
                  <div className="grid h-full place-items-center font-mono text-sm text-muted-foreground">Tambahkan gambar proyek di CMS</div>
                )}
                <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest backdrop-blur">
                  {project.category}
                </span>
              </div>
              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-medium tracking-tight">{project.title}</h3>
                  <p className="mt-1 max-w-sm text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                </div>
                <span className="mt-1 shrink-0 font-mono text-xs text-muted-foreground">{project.role}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="mt-24 grid scroll-mt-8 gap-8 border-y border-line py-10 sm:mt-32 sm:grid-cols-[0.7fr_1.3fr] sm:py-14">
        <div>
          <p className="eyebrow">Tentang saya</p>
          <p className="mt-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">{profile.location}</p>
        </div>
        <div className="max-w-2xl text-lg leading-relaxed sm:text-xl">
          <Content markdown={profile.body} className="cms-copy" />
        </div>
      </section>

      <section id="contact" className="grid scroll-mt-8 gap-8 py-16 sm:grid-cols-[0.7fr_1.3fr] sm:py-24">
        <div>
          <p className="eyebrow">Mari terhubung</p>
          <p className="mt-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">Balas dalam 1–2 hari kerja</p>
        </div>
        <div>
          <h2 className="max-w-2xl text-balance text-4xl font-medium leading-tight tracking-[-0.05em] sm:text-6xl">
            Punya ide yang ingin diwujudkan bersama?
          </h2>
          <a className="mt-8 inline-flex items-center gap-3 rounded-full bg-accent px-6 py-4 text-sm font-medium text-accent-foreground transition-transform hover:-translate-y-0.5" href={`mailto:${profile.email}`}>
            Ceritakan proyekmu <span aria-hidden="true">↗</span>
          </a>
          <div className="mt-12 flex flex-col gap-3 border-t border-line pt-5 text-sm sm:flex-row sm:items-center sm:justify-between">
            <a className="font-medium hover:text-accent" href={`mailto:${profile.email}`}>{profile.email}</a>
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{profile.availability}</span>
          </div>
        </div>
      </section>

      <footer className="flex flex-col gap-3 border-t border-line py-6 font-mono text-[10px] uppercase tracking-widest text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} {profile.title}</span>
        <span>Dibuat dengan perhatian · Indonesia</span>
      </footer>
    </main>
  );
}
