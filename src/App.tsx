import { useEffect, useState, useRef } from "react";
import {
  Shield,
  Code2,
  Terminal,
  Mail,
  MapPin,
  Phone,
  Linkedin,
  ArrowUpRight,
  Lock,
  Cpu,
  GitBranch,
  Palette,
  ChevronDown,
} from "lucide-react";

const THEMES = [
  { id: "green", label: "Green", dot: "bg-[oklch(0.85_0.20_155)]" },
  { id: "cyan", label: "Cyan", dot: "bg-[oklch(0.75_0.16_210)]" },
  { id: "amber", label: "Amber", dot: "bg-[oklch(0.78_0.18_75)]" },
  { id: "purple", label: "Purple", dot: "bg-[oklch(0.72_0.22_300)]" },
  { id: "rose", label: "Rose", dot: "bg-[oklch(0.68_0.20_25)]" },
];

function useTheme() {
  const [themeIndex, setThemeIndex] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem("portfolio-theme");
    if (saved) {
      const idx = THEMES.findIndex((t) => t.id === saved);
      if (idx >= 0) setThemeIndex(idx);
    }
  }, []);

  useEffect(() => {
    const theme = THEMES[themeIndex];
    if (theme.id === "green") {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", theme.id);
    }
    localStorage.setItem("portfolio-theme", theme.id);
  }, [themeIndex]);

  return { theme: THEMES[themeIndex], themeIndex, setThemeIndex };
}

const NAV = [
  { id: "about", label: "about" },
  { id: "experience", label: "experience" },
  { id: "skills", label: "stack" },
  { id: "contact", label: "contact" },
];

const EXPERIENCE = [
  {
    company: "Arab Sea Financial (Seapay)",
    role: "Cybersecurity Engineer",
    period: "08/2025 — Present",
    location: "Riyadh, KSA",
    tag: "security",
    points: [
      "Implemented the SAMA Cybersecurity Framework (CSF), elevating posture to maturity level 3.",
      "Fully configured MDM and IAM/PAM systems to satisfy SAMA CSF controls across servers, devices, and privileged access.",
      "Led the SOC project with a third-party partner — designed and rolled out the infrastructure end-to-end.",
    ],
  },
  {
    company: "SpreadLee",
    role: "Front-End Developer · Part-Time",
    period: "04/2025 — 10/2025",
    location: "Riyadh, KSA",
    tag: "engineering",
    points: [
      "Built a MEAN-stack web app (AngularJS / Node.js / MongoDB) with a full admin dashboard for client management.",
      "Implemented end-to-end CRUD flows wired to a Node.js backend.",
      "Shipped a responsive web build mirroring the mobile app — feature parity, polished motion, smoother UX.",
    ],
  },
  {
    company: "Arab Sea Financial (Seapay)",
    role: "Software Engineer",
    period: "08/2023 — 08/2025",
    location: "Riyadh, KSA",
    tag: "engineering",
    points: [
      "Translated KYC onboarding requirements with business managers into shippable technical specs.",
      "Refactored the company site (HTML/CSS/JS) and migrated it to WordPress so non-technical teams could own content.",
      "Owned the React + Bootstrap frontend of the digital onboarding platform — lazy loading and component splitting cut KYC delivery time up to 2×.",
      "Hardened the internal admin portal so ops and sales could review merchant onboarding faster.",
      "Stepped into the backend to unify API response shapes and remove a class of integration bugs.",
    ],
  },
];

const SKILLS = [
  {
    icon: Code2,
    title: "Software",
    items: ["Python", "Next.js", "Node.js", "React", "Angular", "TypeScript", "Tailwind"],
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    items: ["SAMA CSF", "IAM", "PAM", "MDM", "EDR", "Alibaba Security Center"],
  },
  {
    icon: GitBranch,
    title: "DevOps",
    items: ["GitLab CI/CD", "Docker", "Bash"],
  },
  {
    icon: Cpu,
    title: "Cloud",
    items: ["Alibaba Cloud"],
  },
];

function Nav() {
  const { theme, themeIndex, setThemeIndex } = useTheme();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
        <a href="#top" className="font-mono text-sm font-medium tracking-tight">
          <span className="text-primary">~/</span>firas.abuzahra
        </a>
        <nav className="hidden gap-6 font-mono text-xs uppercase tracking-widest text-muted-foreground md:flex">
          {NAV.map((n, i) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className="transition-colors hover:text-primary"
            >
              <span className="text-primary/60">0{i + 1}.</span> {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div ref={dropdownRef} className="relative">
            <button
              onClick={() => setOpen((v) => !v)}
              className="inline-flex w-[100px] items-center justify-between gap-1.5 rounded-md border border-border bg-card/40 px-2.5 py-1.5 font-mono text-xs text-muted-foreground transition-all hover:border-primary/50 hover:text-primary"
            >
              <span className="flex items-center gap-1.5">
                <Palette className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{theme.label}</span>
              </span>
              <ChevronDown
                className={`h-3 w-3 flex-shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
              />
            </button>
            {open && (
              <div className="absolute right-0 top-full z-50 mt-1 w-[100px] overflow-hidden rounded-md border border-border bg-card/95 shadow-lg backdrop-blur-xl">
                {THEMES.map((t, i) => (
                  <button
                    key={t.id}
                    onClick={() => {
                      setThemeIndex(i);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center gap-1.5 px-2.5 py-1.5 font-mono text-xs transition-colors hover:bg-primary/10 ${
                      i === themeIndex ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    <span className={`h-2 w-2 flex-shrink-0 rounded-full ${t.dot}`} />
                    <span>{t.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <a
            href="mailto:firas.abuzahra@hotmail.com"
            className="hidden items-center gap-2 rounded-md border border-primary/40 bg-primary/10 px-3 py-1.5 font-mono text-xs text-primary transition-all hover:bg-primary hover:text-primary-foreground sm:inline-flex"
          >
            contact <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const phrases = [
    "secure by design.",
    "shipping fintech.",
    "SAMA CSF · level 3.",
    "frontend → backend → SOC.",
  ];
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % phrases.length), 2400);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="top" className="relative pt-12">
      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 font-mono text-xs text-muted-foreground">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
        </span>
        available · Riyadh, KSA
      </div>

      <h1 className="font-sans text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl md:text-8xl">
        Firas
        <br />
        <span className="text-primary text-glow">Abuzahra</span>
      </h1>

      <div className="mt-8 max-w-2xl font-mono text-sm text-muted-foreground sm:text-base">
        <p>
          <span className="text-secondary">$</span> whoami
        </p>
        <p className="mt-2 cursor-blink text-foreground">{phrases[i]}</p>
      </div>

      <p className="mt-10 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
        Software developer and cybersecurity engineer with fintech experience across
        frontend, backend, and compliance. I build polished, scalable interfaces and
        harden the infrastructure they run on.
      </p>

      <div className="mt-10 flex flex-wrap gap-3">
        <a
          href="#experience"
          className="group inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 font-mono text-sm font-medium text-primary-foreground transition-all hover:translate-y-[-2px] hover:shadow-[0_8px_32px_-8px] hover:shadow-primary"
        >
          ./view_experience
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 rounded-md border border-border bg-card/40 px-5 py-3 font-mono text-sm text-foreground transition-colors hover:border-primary/60 hover:text-primary"
        >
          get in touch
        </a>
      </div>
    </section>
  );
}

function SectionHeader({ index, title, kicker }: { index: string; title: string; kicker: string }) {
  return (
    <div className="mb-10 flex items-end justify-between border-b border-border pb-4">
      <div>
        <div className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
          {index} // {kicker}
        </div>
        <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      </div>
      <Terminal className="hidden h-6 w-6 text-muted-foreground sm:block" />
    </div>
  );
}

function About() {
  return (
    <section id="about" className="mt-32 scroll-mt-24">
      <SectionHeader index="01" kicker="about" title="The short version" />
      <div className="grid gap-10 md:grid-cols-5">
        <div className="space-y-5 text-base leading-relaxed text-muted-foreground md:col-span-3">
          <p>
            I'm a fintech engineer working at the seam where{" "}
            <span className="text-foreground">product</span> meets{" "}
            <span className="text-foreground">security</span>. Two years building React
            onboarding platforms for a Saudi payments company, then a step into the
            cybersecurity side of the same business — implementing SAMA CSF, deploying
            IAM/PAM and MDM, and standing up a SOC.
          </p>
          <p>
            I like the tension between shipping fast and shipping safe. Most of what I
            build lives inside regulated environments, so I treat compliance as a
            constraint to design through, not around.
          </p>
        </div>
        <div className="rounded-lg border border-border bg-card/60 p-6 font-mono text-sm md:col-span-2">
          <div className="mb-3 flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-secondary/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-primary/70" />
          </div>
          <div className="space-y-1 text-muted-foreground">
            <div><span className="text-primary">role</span>: cybersecurity engineer</div>
            <div><span className="text-primary">prev</span>: software engineer</div>
            <div><span className="text-primary">based</span>: Riyadh, KSA</div>
            <div><span className="text-primary">domain</span>: fintech / payments</div>
            <div><span className="text-primary">framework</span>: SAMA CSF · level 3</div>
            <div className="pt-2 text-foreground cursor-blink">status: online</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="mt-32 scroll-mt-24">
      <SectionHeader index="02" kicker="experience" title="Where I've shipped" />
      <ol className="relative space-y-6 border-l border-border pl-6 md:pl-10">
        {EXPERIENCE.map((job) => (
          <li key={job.role + job.period} className="group relative">
            <span className="absolute -left-[31px] top-2 flex h-4 w-4 items-center justify-center rounded-full border border-border bg-background md:-left-[44px]">
              <span className="h-1.5 w-1.5 rounded-full bg-primary transition-all group-hover:scale-150 group-hover:shadow-[0_0_12px] group-hover:shadow-primary" />
            </span>
            <article className="rounded-lg border border-border bg-card/60 p-6 transition-all hover:border-primary/40 hover:bg-card sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">{job.role}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    <span className="text-foreground">{job.company}</span> · {job.location}
                  </p>
                </div>
                <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
                  <span
                    className={`rounded-full border px-2 py-0.5 ${
                      job.tag === "security"
                        ? "border-primary/40 text-primary"
                        : "border-secondary/40 text-secondary"
                    }`}
                  >
                    {job.tag}
                  </span>
                  <span>{job.period}</span>
                </div>
              </div>
              <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
                {job.points.map((p, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="mt-1.5 h-1 w-3 flex-shrink-0 bg-primary/60" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="mt-32 scroll-mt-24">
      <SectionHeader index="03" kicker="stack" title="Tools I reach for" />
      <div className="grid gap-4 sm:grid-cols-2">
        {SKILLS.map(({ icon: Icon, title, items }) => (
          <div
            key={title}
            className="group rounded-lg border border-border bg-card/60 p-6 transition-all hover:border-primary/40"
          >
            <div className="flex items-center gap-3">
              <div className="rounded-md border border-border bg-background/60 p-2 text-primary transition-colors group-hover:border-primary/50">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="font-mono text-sm uppercase tracking-widest text-muted-foreground">
                {title}
              </h3>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {items.map((s) => (
                <span
                  key={s}
                  className="rounded border border-border bg-background/60 px-2.5 py-1 font-mono text-xs text-foreground/90"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="mt-32 scroll-mt-24">
      <SectionHeader index="04" kicker="contact" title="Open a channel" />
      <div className="rounded-xl border border-border bg-card/60 p-8 border-glow sm:p-12">
        <div className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
          <Lock className="mr-2 inline h-3.5 w-3.5" /> encrypted preferred
        </div>
        <h3 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
          Building something that needs to be{" "}
          <span className="text-primary text-glow">secure and fast?</span>
        </h3>
        <p className="mt-5 max-w-xl text-muted-foreground">
          Whether it's a fintech UI, a compliance gap to remediate, or a SOC to stand
          up — happy to talk.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <ContactRow icon={Mail} label="email" value="firas.abuzahra@hotmail.com" href="mailto:firas.abuzahra@hotmail.com" />
          <ContactRow icon={Phone} label="phone" value="+966 53 360 9625" href="tel:+966533609625" />
          <ContactRow icon={MapPin} label="location" value="Riyadh, KSA" />
          <ContactRow icon={Linkedin} label="linkedin" value="firas-abuzahra" href="https://www.linkedin.com/in/firas-abuzahra/" />
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  href?: string;
}) {
  const Tag: any = href ? "a" : "div";
  return (
    <Tag
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noreferrer" : undefined}
      className="group flex items-center justify-between rounded-md border border-border bg-background/60 px-4 py-3 transition-all hover:border-primary/50"
    >
      <div className="flex items-center gap-3">
        <Icon className="h-4 w-4 text-primary" />
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            {label}
          </div>
          <div className="text-sm text-foreground">{value}</div>
        </div>
      </div>
      {href && (
        <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
      )}
    </Tag>
  );
}

function Footer() {
  return (
    <footer className="relative z-10 border-t border-border/60">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-6 py-8 font-mono text-xs text-muted-foreground sm:flex-row sm:items-center sm:px-10">
        <div>
          <span className="text-primary">©</span> {new Date().getFullYear()} firas abuzahra · all systems nominal
        </div>
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          built secure · deployed fast
        </div>
      </div>
    </footer>
  );
}

function App() {

  return (
    
    <div className="relative min-h-screen overflow-hidden">
      {/* ambient scan line */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="scan-line animate-scan absolute inset-x-0 h-40" />
      </div>

      <Nav />
      <main className="relative z-10 mx-auto max-w-6xl px-6 pb-32 pt-28 sm:px-10">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
