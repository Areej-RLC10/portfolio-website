import type { ReactNode } from "react";
import Reveal from "@/components/Reveal";
import RevealText from "@/components/RevealText";
import Spotlight from "@/components/Spotlight";
import Marquee from "@/components/Marquee";
import ContactForm from "@/components/ContactForm";
import Navbar from "@/components/Navbar";
import { profile, projects, skillGroups, experience, education } from "@/lib/data";

function Section({ id, num, title, children }: { id: string; num: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-5xl px-6 py-20">
      <Reveal>
        <p className="mb-10 text-xs uppercase tracking-[0.3em]">
          <span className="text-accent">{num} /</span> <span className="text-mute">{title}</span>
        </p>
      </Reveal>
      {children}
    </section>
  );
}

const btn = "rounded-full px-6 py-3 text-sm transition";
const label = "font-mono text-[11px] uppercase tracking-[0.25em] text-mute";
const cvFile = `${profile.name.replace(/\s+/g, "-")}-CV.pdf`;

export default function Home() {
  return (
    <main>
      <Navbar />

      {/* Hero */}
      <Spotlight>
        <section id="top" className="relative mx-auto flex max-w-6xl flex-col items-center px-6 pb-16 pt-12">
          <div className={`flex w-full items-start justify-between ${label}`}>
            <p className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
              {profile.status}
            </p>
            
            {/* Location & Quote */}
            <p className="hidden items-center gap-2 sm:flex">
              <span>{profile.location}</span>
              <span className="text-line">·</span>
              <span className="italic text-ink">Thinking beyond time</span>
            </p>
          </div>

          {/* Portrait */}
          <Reveal delay={0.1}>
            <div className="relative mt-12 flex w-full justify-center">
              <img
                src="/hero.png" // Ensure this file exists in your public folder exactly as "hero.png"
                alt={`Portrait of ${profile.name}`}
                className="pointer-events-none relative w-[85vw] max-w-[550px] select-none object-cover
                           contrast-125 brightness-110 grayscale
                           [mask-image:linear-gradient(to_bottom,black_85%,transparent_100%)]
                           [-webkit-mask-image:linear-gradient(to_bottom,black_85%,transparent_100%)]"
              />
            </div>
          </Reveal>

          {/* Name overlapping the portrait */}
          <RevealText
            text={profile.name}
            mutedLast={1}
            delay={0.25}
            className="relative z-10 -mt-24 max-w-4xl text-balance text-center font-serif text-[clamp(3.25rem,10vw,8.5rem)] leading-[0.92] tracking-tight drop-shadow-[0_8px_32px_rgba(0,0,0,1)] sm:-mt-32 md:-mt-40"
          />

          <Reveal delay={0.7}>
            <p className="mx-auto mt-8 max-w-lg text-balance text-center text-lg">{profile.tagline}</p>
          </Reveal>
          <Reveal delay={0.8}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a href="#projects" className={`${btn} bg-ink text-bg hover:bg-accent`}>
                Explore my work ↓
              </a>
              <a href="/resume.pdf" download={cvFile} className={`${btn} border border-line hover:border-accent`}>
                Download CV
              </a>
              <a
                href="#contact"
                className="border-b border-ink px-1 pb-1 text-sm transition hover:border-accent hover:text-accent"
              >
                Start a conversation ↗
              </a>
            </div>
          </Reveal>

          <div className={`mt-16 flex w-full items-center justify-between ${label}`}>
            <span>Scroll to discover ↓</span>
            <span className="hidden sm:block">Frontend · React · Tailwind CSS</span>
          </div>
        </section>
      </Spotlight>

      <Marquee items={skillGroups.flatMap((g) => g.items)} />

      {/* About */}
      <Section id="about" num="01" title="About">
        <div className="grid gap-12 md:grid-cols-5 items-start">
          <div className="md:col-span-3">
            <Reveal>
              <p className="max-w-xl text-lg leading-relaxed text-mute">
                {profile.about}
              </p>
            </Reveal>
          </div>

          <div className="md:col-span-2">
            <Reveal delay={0.2}>
              <div className="flex flex-col gap-6 rounded-2xl border border-line bg-surface/50 p-6">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.25em] text-ink">
                  Quick Facts
                </h3>
                <ul className="flex flex-col gap-4">
                  <li className="flex items-center gap-3 text-sm text-mute">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-bg text-accent">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                    </span>
                    Based in {profile.location}
                  </li>
                  <li className="flex items-center gap-3 text-sm text-mute">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-bg text-accent">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>
                    </span>
                    BSc (Hons) Computing
                  </li>
                  <li className="flex items-center gap-3 text-sm text-mute">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-bg text-accent">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
                    </span>
                    React & Next.js Enthusiast
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects" num="02" title="Projects">
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_0_30px_rgba(255,122,61,0.1)]">
                {p.image && (
                  <div className="relative aspect-video w-full shrink-0 border-b border-line bg-bg">
                    <img
                      src={p.image}
                      alt={`${p.title} screenshot`}
                      className="absolute inset-0 h-full w-full object-cover object-top brightness-[0.7] transition duration-500 group-hover:brightness-100"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs text-accent">{p.year}</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold">{p.title}</h3>
                  <p className="mt-3 flex-1 text-mute">{p.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {p.stack.map((t) => (
                      <li key={t} className="rounded-full border border-line px-3 py-1 text-xs">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex gap-5 text-sm">
                    {p.live && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noreferrer"
                        className="text-accent underline underline-offset-4"
                      >
                        Live ↗
                      </a>
                    )}
                    <a href={p.repo} target="_blank" rel="noreferrer" className="underline underline-offset-4">
                      Code
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Skills */}
      <Section id="skills" num="03" title="Skills">
        <div className="grid gap-10 sm:grid-cols-2">
          {skillGroups.map((g) => {
            const getIcon = (name: string) => {
              switch (name.toLowerCase()) {
                case "frontend":
                  return (
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="20" height="14" x="2" y="3" rx="2" /><line x1="8" x2="16" y1="21" y2="21" /><line x1="12" x2="12" y1="17" y2="21" />
                    </svg>
                  );
                case "backend & data":
                  return (
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M3 5V19A9 3 0 0 0 21 19V5" /><path d="M3 12A9 3 0 0 0 21 12" />
                    </svg>
                  );
                case "workflow":
                  return (
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="6" x2="6" y1="3" y2="15" /><circle cx="18" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><path d="M18 9a9 9 0 0 1-9 9" />
                    </svg>
                  );
                case "ai tools":
                  return (
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 8V4H8" /><rect width="16" height="12" x="4" y="8" rx="2" /><path d="M2 14h2" /><path d="M20 14h2" /><path d="M15 13v2" /><path d="M9 13v2" />
                    </svg>
                  );
                default:
                  return null;
              }
            };

            return (
              <Reveal key={g.name}>
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface text-accent shadow-[0_0_15px_rgba(255,122,61,0.15)]">
                    {getIcon(g.name)}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-ink">{g.name}</h3>
                </div>
                
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-line bg-surface/30 px-3 py-1.5 text-sm text-mute transition hover:border-accent hover:text-ink hover:bg-surface"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Experience & Education */}
      <Section id="experience" num="04" title="Experience & Education">
        {experience.map((e) => (
          <Reveal key={e.role}>
            <div className="relative mb-10 border-l border-line pl-6">
              <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_10px_rgba(255,122,61,0.5)]" />
              <p className="text-sm text-accent">{e.period}</p>
              <h3 className="font-display text-xl font-semibold">{e.role}</h3>
              <p className="text-mute">{e.org}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-mute">
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
        <Reveal>
          <div className="relative border-l border-line pl-6">
            <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_10px_rgba(255,122,61,0.5)]" />
            <p className="text-sm text-accent">{education.period}</p>
            <h3 className="font-display text-xl font-semibold">{education.degree}</h3>
            <p className="text-mute">{education.school}</p>
          </div>
        </Reveal>
      </Section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-5xl px-6 pb-20 pt-24">
        <div className="grid gap-14 md:grid-cols-2">
          <Reveal>
            <p className={`mb-8 flex items-center gap-2 ${label}`}>
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
              {profile.status}
            </p>
            <h2 className="font-serif text-4xl leading-[1.05] tracking-tight md:text-6xl">
              Got a role or a project in mind? <span className="italic text-accent">Say hello.</span>
            </h2>
            <p className="mt-8 max-w-sm text-mute">
              Internships, junior frontend roles and freelance projects. If our paths overlap, I&apos;d love to hear
              from you.
            </p>
            <p className="mt-6 text-sm text-mute">
              Prefer email?{" "}
              <a
                href={`mailto:${profile.email}`}
                className="border-b border-accent pb-0.5 text-ink transition hover:text-accent"
              >
                {profile.email}
              </a>
            </p>
            <a
              href="/resume.pdf"
              download={cvFile}
              className={`${btn} mt-8 inline-block border border-line hover:border-accent`}
            >
              Download CV
            </a>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="w-full">
               <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="mx-auto max-w-5xl px-6">
        <div className="flex flex-wrap items-center justify-between gap-6 border-t border-line py-8">
          <span className="font-serif text-2xl">
            {profile.name}
            <span className="text-accent">.</span>
          </span>
          <div className="flex flex-wrap items-center gap-6 text-sm text-mute">
            <a href={profile.github} target="_blank" rel="noreferrer" className="transition hover:text-accent">
              GitHub ↗
            </a>
            {profile.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="transition hover:text-accent">
                LinkedIn ↗
              </a>
            )}
            <a href={`mailto:${profile.email}`} className="transition hover:text-accent">
              Email ↗
            </a>
            <a
              href="#top"
              aria-label="Back to top"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-ink transition hover:border-accent hover:text-accent"
            >
              ↑
            </a>
          </div>
        </div>
        <div className={`flex flex-wrap justify-between gap-2 border-t border-line py-6 ${label}`}>
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span>{profile.location}</span>
        </div>
      </footer>
    </main>
  );
}