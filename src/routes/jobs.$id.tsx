import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft, MapPin, Briefcase, Wifi, Calendar, Check,
  Users, IndianRupee, Building2, Share2,
} from "lucide-react";
import { findJob, relativeTime } from "@/lib/jobs";

export const Route = createFileRoute("/jobs/$id")({
  head: ({ params }) => ({
    meta: [
      { title: `Job opening · NaukriPath` },
      { name: "description", content: `View details for job ${params.id} on NaukriPath.` },
    ],
  }),
  component: JobDetail,
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-6 py-24 text-center">
      <h1 className="font-display text-3xl font-semibold">Job not found</h1>
      <p className="mt-2 text-muted-foreground">This opening may have been filled or removed.</p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-white text-sm font-medium"
        style={{ background: "var(--gradient-brand)" }}
      >
        <ArrowLeft className="w-4 h-4" /> Back to jobs
      </Link>
    </div>
  ),
});

function JobDetail() {
  const { id } = Route.useParams();
  const job = findJob(id);
  if (!job) throw notFound();

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> All jobs
      </Link>

      {/* Header card */}
      <div className="mt-6 rounded-3xl border border-border bg-card p-6 md:p-8 relative overflow-hidden">
        <div
          className="absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-40"
          style={{ background: `radial-gradient(circle, ${job.logoColor ?? "var(--saffron)"}, transparent 70%)` }}
        />
        <div className="relative flex items-start gap-5">
          <div
            className="w-16 h-16 rounded-2xl grid place-items-center font-display font-bold text-2xl text-white shrink-0 shadow-md"
            style={{ background: job.logoColor ?? "var(--primary)" }}
          >
            {job.company[0]}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 text-sm">
              <Building2 className="w-4 h-4 text-muted-foreground" />
              <span className="font-semibold" style={{ color: job.logoColor ?? "var(--muted-foreground)" }}>
                {job.company}
              </span>
            </div>
            <h1 className="font-display text-3xl md:text-5xl font-semibold tracking-tight mt-1">
              {job.title}
            </h1>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
          <Meta icon={MapPin} label="Location" value={job.location} />
          <Meta icon={Briefcase} label="Type" value={job.type} />
          <Meta icon={Users} label="Experience" value={job.experience} />
          {job.salary && <Meta icon={IndianRupee} label="Salary" value={job.salary} accent />}
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5">
          <span
            className="text-xs px-2.5 py-1 rounded-full font-medium"
            style={{ background: "color-mix(in oklch, var(--teal) 12%, transparent)", color: "var(--teal)" }}
          >
            {job.category}
          </span>
          {job.remote && (
            <span
              className="text-xs px-2.5 py-1 rounded-full font-medium inline-flex items-center gap-1"
              style={{ background: "color-mix(in oklch, var(--success) 12%, transparent)", color: "var(--success)" }}
            >
              <Wifi className="w-3 h-3" /> Remote friendly
            </span>
          )}
          {job.tags.map((t) => (
            <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-surface-muted text-muted-foreground">
              {t}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between text-sm text-muted-foreground border-t border-border pt-4">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-4 h-4" /> Posted {relativeTime(job.postedAt)}
          </span>
          {job.openings && (
            <span className="font-semibold" style={{ color: "var(--saffron)" }}>
              {job.openings} opening{job.openings > 1 ? "s" : ""}
            </span>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="mt-8 space-y-10">
        <section>
          <h2 className="font-display text-2xl font-semibold mb-3">About the role</h2>
          <p className="text-lg leading-relaxed text-foreground/85">{job.description}</p>
        </section>

        {job.responsibilities.length > 0 && (
          <section>
            <h2 className="font-display text-2xl font-semibold mb-4">What you'll do</h2>
            <ul className="space-y-2.5">
              {job.responsibilities.map((r) => (
                <li key={r} className="flex items-start gap-3">
                  <span
                    className="w-5 h-5 rounded-full grid place-items-center shrink-0 mt-0.5"
                    style={{ background: "color-mix(in oklch, var(--saffron) 20%, transparent)", color: "var(--saffron)" }}
                  >
                    <Check className="w-3 h-3" />
                  </span>
                  <span className="text-foreground/90">{r}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {job.requirements.length > 0 && (
          <section>
            <h2 className="font-display text-2xl font-semibold mb-4">We're looking for</h2>
            <ul className="space-y-2.5">
              {job.requirements.map((r) => (
                <li key={r} className="flex items-start gap-3">
                  <span
                    className="w-5 h-5 rounded-full grid place-items-center shrink-0 mt-0.5"
                    style={{ background: "color-mix(in oklch, var(--teal) 20%, transparent)", color: "var(--teal)" }}
                  >
                    <Check className="w-3 h-3" />
                  </span>
                  <span className="text-foreground/90">{r}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {/* Sticky apply */}
      <div className="mt-12 sticky bottom-4">
        <div
          className="rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4 shadow-2xl text-white"
          style={{ background: "var(--gradient-hero)" }}
        >
          <div>
            <p className="font-display text-xl font-semibold">Ready to apply?</p>
            <p className="text-sm text-white/70">Applications go directly to {job.company}.</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => {
                if (typeof navigator !== "undefined" && navigator.share) {
                  navigator.share({ title: job.title, url: window.location.href }).catch(() => {});
                } else if (typeof navigator !== "undefined") {
                  navigator.clipboard?.writeText(window.location.href);
                }
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-sm font-medium transition-colors"
            >
              <Share2 className="w-4 h-4" /> Share
            </button>
            <a
              href={job.applyUrl || "#"}
              onClick={(e) => {
                if (!job.applyUrl) {
                  e.preventDefault();
                  alert(`Demo: this would open the application flow for ${job.company}.`);
                }
              }}
              className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-lg font-semibold hover:opacity-90 transition-all"
              style={{ background: "var(--gradient-warm)" }}
            >
              Apply now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function Meta({
  icon: Icon, label, value, accent = false,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="rounded-xl border border-border bg-surface/60 p-3">
      <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-muted-foreground">
        <Icon className="w-3 h-3" /> {label}
      </div>
      <p
        className={`mt-1 text-sm font-semibold ${accent ? "" : "text-foreground"}`}
        style={accent ? { color: "var(--saffron)" } : undefined}
      >
        {value}
      </p>
    </div>
  );
}
