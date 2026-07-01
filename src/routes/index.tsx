import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  Search, MapPin, Briefcase, Wifi, X, Sparkles, ArrowRight,
  GraduationCap, TrendingUp, Building2, Code2, Palette, LineChart,
  Megaphone, Wallet, Handshake, Rocket, Boxes, Users,
} from "lucide-react";
import { loadJobs, relativeTime, type Job, type JobType, type Experience, type Category } from "@/lib/jobs";
import heroImage from "@/assets/hero-workspace.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NaukriPath — India's curated job board for freshers & pros" },
      { name: "description", content: "Discover jobs and internships from India's top companies. Filter by role, experience, city, and remote." },
      { property: "og:title", content: "NaukriPath — Jobs across India" },
      { property: "og:description", content: "Curated openings for freshers, students, and experienced professionals across India." },
    ],
  }),
  component: Index,
});

const JOB_TYPES: JobType[] = ["Full-time", "Part-time", "Contract", "Internship"];
const EXPERIENCE_LEVELS: Experience[] = ["Fresher", "0-1 yrs", "1-3 yrs", "3-5 yrs", "5+ yrs"];

const CATEGORIES: { name: Category; icon: React.ComponentType<{ className?: string }>; tint: string }[] = [
  { name: "Engineering", icon: Code2, tint: "var(--teal)" },
  { name: "Design", icon: Palette, tint: "var(--plum)" },
  { name: "Product", icon: Rocket, tint: "var(--saffron)" },
  { name: "Data & AI", icon: LineChart, tint: "var(--teal)" },
  { name: "Marketing", icon: Megaphone, tint: "var(--saffron)" },
  { name: "Finance", icon: Wallet, tint: "var(--plum)" },
  { name: "Sales", icon: Handshake, tint: "var(--saffron)" },
  { name: "Operations", icon: Boxes, tint: "var(--teal)" },
];

const POPULAR_CITIES = ["Bengaluru", "Mumbai", "Hyderabad", "Pune", "Gurugram", "Chennai", "Remote"];

function Index() {
  const allJobs = useMemo(() => loadJobs(), []);
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [selectedTypes, setSelectedTypes] = useState<Set<JobType>>(new Set());
  const [selectedExp, setSelectedExp] = useState<Set<Experience>>(new Set());
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const loc = location.trim().toLowerCase();
    return allJobs.filter((j) => {
      if (remoteOnly && !j.remote) return false;
      if (selectedTypes.size && !selectedTypes.has(j.type)) return false;
      if (selectedExp.size && !selectedExp.has(j.experience)) return false;
      if (selectedCategory && j.category !== selectedCategory) return false;
      if (loc && !j.location.toLowerCase().includes(loc)) return false;
      if (!q) return true;
      return (
        j.title.toLowerCase().includes(q) ||
        j.company.toLowerCase().includes(q) ||
        j.tags.some((t) => t.toLowerCase().includes(q)) ||
        j.category.toLowerCase().includes(q) ||
        j.description.toLowerCase().includes(q)
      );
    });
  }, [allJobs, query, location, remoteOnly, selectedTypes, selectedExp, selectedCategory]);

  const featured = filtered.filter((j) => j.featured);
  const rest = filtered.filter((j) => !j.featured);

  const activeFilters =
    (remoteOnly ? 1 : 0) + selectedTypes.size + selectedExp.size +
    (location ? 1 : 0) + (query ? 1 : 0) + (selectedCategory ? 1 : 0);

  function toggleSet<T>(set: Set<T>, value: T, setter: (s: Set<T>) => void) {
    const next = new Set(set);
    if (next.has(value)) next.delete(value); else next.add(value);
    setter(next);
  }
  function clearAll() {
    setQuery(""); setLocation(""); setRemoteOnly(false);
    setSelectedTypes(new Set()); setSelectedExp(new Set()); setSelectedCategory(null);
  }

  const totalJobs = allJobs.length;
  const totalOpenings = allJobs.reduce((sum, j) => sum + (j.openings ?? 1), 0);
  const totalCompanies = new Set(allJobs.map((j) => j.company)).size;

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 -z-10"
          style={{ background: "var(--gradient-hero)" }}
        />
        {/* orbs */}
        <div className="absolute -z-10 top-20 -left-20 w-96 h-96 rounded-full blur-3xl opacity-40"
             style={{ background: "radial-gradient(circle, var(--saffron), transparent 70%)" }} />
        <div className="absolute -z-10 top-40 right-0 w-[500px] h-[500px] rounded-full blur-3xl opacity-30"
             style={{ background: "radial-gradient(circle, var(--teal), transparent 70%)" }} />

        <div className="mx-auto max-w-6xl px-6 pt-16 pb-24 md:pt-24 md:pb-32 text-white">
          <div className="grid md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-medium bg-white/10 border border-white/15 backdrop-blur rounded-full px-3 py-1">
                <Sparkles className="w-3.5 h-3.5" style={{ color: "var(--saffron)" }} />
                <span className="tracking-wide">India's most trusted curated job board</span>
              </div>
              <h1 className="mt-5 font-display text-5xl md:text-7xl font-semibold leading-[1.02] tracking-tight">
                Your next role,{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{ backgroundImage: "var(--gradient-warm)" }}
                >
                  crafted for you.
                </span>
              </h1>
              <p className="mt-5 text-lg md:text-xl text-white/70 max-w-xl">
                Freshers, students, and experienced professionals — discover roles at
                India's fastest-growing companies. From Bengaluru to Mumbai.
              </p>

              {/* Search bar */}
              <div className="mt-8 bg-white/95 text-foreground rounded-2xl p-2 flex flex-col md:flex-row gap-2 shadow-2xl backdrop-blur">
                <label className="flex items-center gap-2 flex-1 px-3 py-2.5">
                  <Search className="w-4 h-4 text-muted-foreground shrink-0" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Job title, skill, or company"
                    className="w-full bg-transparent outline-none text-sm placeholder:text-muted-foreground"
                  />
                </label>
                <div className="hidden md:block w-px bg-border my-1.5" />
                <label className="flex items-center gap-2 flex-1 px-3 py-2.5">
                  <MapPin className="w-4 h-4 text-muted-foreground shrink-0" />
                  <input
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="City or 'Remote'"
                    className="w-full bg-transparent outline-none text-sm placeholder:text-muted-foreground"
                  />
                </label>
                <button
                  className="inline-flex items-center justify-center gap-1.5 px-6 py-3 rounded-xl text-sm font-semibold text-white shadow-md hover:opacity-90 hover:shadow-lg transition-all"
                  style={{ background: "var(--gradient-brand)" }}
                  onClick={() => {
                    document.getElementById("results")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Find Jobs <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Popular cities */}
              <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
                <span className="text-white/50 text-xs uppercase tracking-widest mr-1">Popular:</span>
                {POPULAR_CITIES.map((c) => (
                  <button
                    key={c}
                    onClick={() => {
                      if (c === "Remote") setRemoteOnly(true);
                      else setLocation(c);
                    }}
                    className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-white/80 hover:text-white transition-all text-xs"
                  >
                    {c}
                  </button>
                ))}
              </div>

              {/* Stats */}
              <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
                <Stat value={`${totalOpenings}+`} label="Open positions" />
                <Stat value={`${totalCompanies}+`} label="Top companies" />
                <Stat value="14+" label="Cities in India" />
              </div>
            </div>

            {/* Hero image */}
            <div className="md:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/10">
                <img
                  src={heroImage}
                  alt="Young Indian professionals collaborating at a modern workspace"
                  width={1600}
                  height={1200}
                  className="w-full h-full object-cover aspect-[4/5]"
                />
                <div className="absolute inset-0"
                     style={{ background: "linear-gradient(180deg, transparent 40%, oklch(0.18 0.05 265 / 0.5))" }} />
              </div>
              {/* Floating badges */}
              <div className="absolute -bottom-4 -left-4 bg-white text-foreground rounded-2xl shadow-xl p-3 flex items-center gap-2.5 animate-float">
                <div className="w-9 h-9 rounded-lg grid place-items-center"
                     style={{ background: "var(--gradient-warm)" }}>
                  <GraduationCap className="w-4 h-4 text-white" />
                </div>
                <div className="text-xs">
                  <p className="font-semibold">Freshers welcome</p>
                  <p className="text-muted-foreground">40+ hiring today</p>
                </div>
              </div>
              <div className="hidden sm:flex absolute -top-4 -right-2 bg-white text-foreground rounded-2xl shadow-xl p-3 items-center gap-2.5 animate-float" style={{ animationDelay: "1.5s" }}>
                <div className="w-9 h-9 rounded-lg grid place-items-center"
                     style={{ background: "var(--teal)" }}>
                  <TrendingUp className="w-4 h-4 text-white" />
                </div>
                <div className="text-xs">
                  <p className="font-semibold">Avg ₹22 LPA</p>
                  <p className="text-muted-foreground">for 1-3 yrs exp</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-6xl px-6 pt-16">
        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--saffron)" }}>
              Browse by category
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold mt-1">
              Find your calling
            </h2>
          </div>
          {selectedCategory && (
            <button
              onClick={() => setSelectedCategory(null)}
              className="text-sm text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
            >
              <X className="w-3.5 h-3.5" /> Clear category
            </button>
          )}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.name;
            const count = allJobs.filter((j) => j.category === cat.name).length;
            const Icon = cat.icon;
            return (
              <button
                key={cat.name}
                onClick={() => setSelectedCategory(active ? null : cat.name)}
                className="group relative rounded-2xl border border-border bg-card p-4 text-left card-hover"
                style={active ? { borderColor: cat.tint, background: `color-mix(in oklch, ${cat.tint} 8%, var(--card))` } : undefined}
              >
                <div
                  className="w-10 h-10 rounded-xl grid place-items-center transition-transform group-hover:scale-110"
                  style={{ background: `color-mix(in oklch, ${cat.tint} 15%, transparent)`, color: cat.tint }}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <p className="mt-3 font-semibold text-foreground">{cat.name}</p>
                <p className="text-xs text-muted-foreground">{count} openings</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* RESULTS */}
      <section id="results" className="mx-auto max-w-6xl px-6 pt-16 scroll-mt-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--teal)" }}>
              Openings
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold mt-1">
              {filtered.length} {filtered.length === 1 ? "role" : "roles"} waiting for you
            </h2>
          </div>
          <p className="text-sm text-muted-foreground">Sorted by most recent</p>
        </div>

        {/* Filter chips */}
        <div className="rounded-2xl border border-border bg-card/60 backdrop-blur p-4 mb-6 space-y-3">
          <FilterRow label="Job type">
            {JOB_TYPES.map((t) => (
              <Chip
                key={t}
                active={selectedTypes.has(t)}
                onClick={() => toggleSet(selectedTypes, t, setSelectedTypes)}
              >
                {t}
              </Chip>
            ))}
          </FilterRow>
          <FilterRow label="Experience">
            {EXPERIENCE_LEVELS.map((e) => (
              <Chip
                key={e}
                active={selectedExp.has(e)}
                onClick={() => toggleSet(selectedExp, e, setSelectedExp)}
                tone="teal"
              >
                {e === "Fresher" && <GraduationCap className="w-3 h-3" />}
                {e}
              </Chip>
            ))}
            <button
              onClick={() => setRemoteOnly((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                remoteOnly
                  ? "text-white border-transparent"
                  : "bg-background text-muted-foreground border-border hover:border-foreground/40 hover:text-foreground"
              }`}
              style={remoteOnly ? { background: "var(--teal)" } : undefined}
            >
              <Wifi className="w-3 h-3" /> Remote only
            </button>
          </FilterRow>
          {activeFilters > 0 && (
            <div className="flex justify-end pt-1">
              <button
                onClick={clearAll}
                className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
              >
                <X className="w-3.5 h-3.5" /> Clear all filters ({activeFilters})
              </button>
            </div>
          )}
        </div>

        {filtered.length === 0 ? (
          <EmptyState onClear={clearAll} />
        ) : (
          <div className="space-y-8">
            {featured.length > 0 && (
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-widest inline-flex items-center gap-1.5" style={{ color: "var(--saffron)" }}>
                  <Sparkles className="w-3.5 h-3.5" /> Featured openings
                </p>
                {featured.map((job) => <JobCard key={job.id} job={job} featured />)}
              </div>
            )}
            {rest.length > 0 && (
              <div className="space-y-3">
                {featured.length > 0 && (
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    All openings
                  </p>
                )}
                {rest.map((job) => <JobCard key={job.id} job={job} />)}
              </div>
            )}
          </div>
        )}
      </section>

      {/* CTA banner */}
      <section className="mx-auto max-w-6xl px-6 pt-24">
        <div
          className="relative overflow-hidden rounded-3xl p-8 md:p-12 text-white"
          style={{ background: "var(--gradient-hero)" }}
        >
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full blur-3xl opacity-40"
               style={{ background: "radial-gradient(circle, var(--saffron), transparent)" }} />
          <div className="relative grid md:grid-cols-2 gap-6 items-center">
            <div>
              <p className="text-xs uppercase tracking-widest text-white/60">For Employers</p>
              <h3 className="font-display text-3xl md:text-4xl font-semibold mt-2">
                Hire from India's most curated talent pool.
              </h3>
              <p className="mt-3 text-white/70 max-w-md">
                Post an opening in 60 seconds. Reach freshers from top colleges and experienced pros looking for their next challenge.
              </p>
            </div>
            <div className="flex md:justify-end">
              <Link
                to="/post"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-primary bg-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
              >
                <Building2 className="w-4 h-4" />
                Post a job — free
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-display text-3xl font-semibold text-white">{value}</p>
      <p className="text-xs text-white/60 mt-0.5">{label}</p>
    </div>
  );
}

function FilterRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider min-w-[90px]">{label}</span>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

function Chip({
  active, onClick, children, tone = "primary",
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  tone?: "primary" | "teal";
}) {
  const activeBg = tone === "teal" ? "var(--teal)" : "var(--primary)";
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
        active
          ? "text-white border-transparent shadow-sm"
          : "bg-background text-muted-foreground border-border hover:border-foreground/40 hover:text-foreground"
      }`}
      style={active ? { background: activeBg } : undefined}
    >
      {children}
    </button>
  );
}

function JobCard({ job, featured = false }: { job: Job; featured?: boolean }) {
  return (
    <Link
      to="/jobs/$id"
      params={{ id: job.id }}
      className="group block rounded-2xl border border-border bg-card p-5 md:p-6 card-hover relative overflow-hidden"
    >
      {featured && (
        <div
          className="absolute top-0 right-0 px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-bl-xl text-white"
          style={{ background: "var(--gradient-warm)" }}
        >
          Featured
        </div>
      )}
      <div className="flex items-start gap-4">
        <div
          className="w-12 h-12 rounded-xl grid place-items-center font-display font-bold text-white shrink-0 shadow-md"
          style={{ background: job.logoColor ?? "var(--primary)" }}
        >
          {job.company[0]}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
            <h3 className="font-display text-xl font-semibold text-foreground group-hover:opacity-90 transition-colors">
              {job.title}
            </h3>
            <span className="text-sm font-medium" style={{ color: job.logoColor ?? "var(--muted-foreground)" }}>
              {job.company}
            </span>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />{job.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5" />{job.type}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" />{job.experience}
            </span>
            {job.remote && (
              <span className="inline-flex items-center gap-1.5" style={{ color: "var(--success)" }}>
                <Wifi className="w-3.5 h-3.5" /> Remote
              </span>
            )}
            {job.salary && (
              <span className="font-semibold text-foreground">{job.salary}</span>
            )}
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <span
              className="text-[11px] px-2 py-0.5 rounded-full font-medium"
              style={{ background: "color-mix(in oklch, var(--teal) 12%, transparent)", color: "var(--teal)" }}
            >
              {job.category}
            </span>
            {job.tags.map((tag) => (
              <span key={tag} className="text-[11px] px-2 py-0.5 rounded-full bg-surface-muted text-muted-foreground">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="hidden sm:flex flex-col items-end text-xs text-muted-foreground whitespace-nowrap">
          <span>{relativeTime(job.postedAt)}</span>
          {job.openings && job.openings > 1 && (
            <span className="mt-1 font-semibold" style={{ color: "var(--saffron)" }}>
              {job.openings} openings
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

function EmptyState({ onClear }: { onClear: () => void }) {
  return (
    <div className="text-center py-20 border border-dashed border-border rounded-2xl bg-surface/50">
      <div className="w-14 h-14 rounded-full bg-surface-muted grid place-items-center mx-auto">
        <Search className="w-6 h-6 text-muted-foreground" />
      </div>
      <h3 className="mt-4 font-display text-xl font-semibold">No matching openings</h3>
      <p className="mt-1 text-sm text-muted-foreground">Try broadening your filters.</p>
      <button
        onClick={onClear}
        className="mt-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-white text-sm font-medium hover:opacity-90 transition-opacity"
        style={{ background: "var(--gradient-brand)" }}
      >
        Clear filters
      </button>
    </div>
  );
}
