import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { saveJob, type Job, type JobType, type Experience, type Category } from "@/lib/jobs";

export const Route = createFileRoute("/post")({
  head: () => ({
    meta: [
      { title: "Post a job · NaukriPath" },
      { name: "description", content: "List an opening on NaukriPath — India's curated job board." },
    ],
  }),
  component: PostJob,
});

const TYPES: JobType[] = ["Full-time", "Part-time", "Contract", "Internship"];
const EXP: Experience[] = ["Fresher", "0-1 yrs", "1-3 yrs", "3-5 yrs", "5+ yrs"];
const CATS: Category[] = [
  "Engineering", "Design", "Product", "Marketing",
  "Data & AI", "Finance", "Sales", "Operations",
];
const BRAND_COLORS = ["#0EA5A4", "#E23744", "#2874F0", "#FC8019", "#5F259F", "#EE3124", "#00D290", "#F43397"];

function PostJob() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    remote: false,
    type: "Full-time" as JobType,
    experience: "Fresher" as Experience,
    category: "Engineering" as Category,
    salary: "",
    tags: "",
    description: "",
    responsibilities: "",
    requirements: "",
    applyUrl: "",
  });
  const [submitting, setSubmitting] = useState(false);

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    const job: Job = {
      id: `custom-${Date.now()}`,
      title: form.title.trim(),
      company: form.company.trim(),
      logoColor: BRAND_COLORS[Math.floor(Math.random() * BRAND_COLORS.length)],
      location: form.location.trim() || "Remote — India",
      remote: form.remote,
      type: form.type,
      experience: form.experience,
      category: form.category,
      salary: form.salary.trim() || undefined,
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
      description: form.description.trim(),
      responsibilities: form.responsibilities.split("\n").map((s) => s.trim()).filter(Boolean),
      requirements: form.requirements.split("\n").map((s) => s.trim()).filter(Boolean),
      applyUrl: form.applyUrl.trim() || undefined,
      postedAt: new Date().toISOString(),
      openings: 1,
    };
    saveJob(job);
    setTimeout(() => navigate({ to: "/jobs/$id", params: { id: job.id } }), 250);
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-10">
      <button
        onClick={() => navigate({ to: "/" })}
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back
      </button>

      <div className="mt-4">
        <div className="inline-flex items-center gap-2 text-xs font-medium bg-surface border border-border rounded-full px-3 py-1 text-muted-foreground">
          <CheckCircle2 className="w-3.5 h-3.5" style={{ color: "var(--success)" }} />
          Free to post — visible immediately
        </div>
        <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight">
          Post an opening
        </h1>
        <p className="mt-2 text-muted-foreground">
          Reach thousands of Indian job seekers — freshers, students, and experienced pros.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-10 space-y-8">
        <Section title="The role">
          <Field label="Job title" required>
            <input required value={form.title} onChange={(e) => update("title", e.target.value)}
              placeholder="e.g. Software Engineer I" className="input" />
          </Field>
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Company" required>
              <input required value={form.company} onChange={(e) => update("company", e.target.value)}
                placeholder="Your company" className="input" />
            </Field>
            <Field label="Location">
              <input value={form.location} onChange={(e) => update("location", e.target.value)}
                placeholder="e.g. Bengaluru, KA" className="input" />
            </Field>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <Field label="Category">
              <select value={form.category} onChange={(e) => update("category", e.target.value as Category)} className="input">
                {CATS.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </Field>
            <Field label="Type">
              <select value={form.type} onChange={(e) => update("type", e.target.value as JobType)} className="input">
                {TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </Field>
            <Field label="Experience">
              <select value={form.experience} onChange={(e) => update("experience", e.target.value as Experience)} className="input">
                {EXP.map((x) => <option key={x} value={x}>{x}</option>)}
              </select>
            </Field>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Salary (optional)">
              <input value={form.salary} onChange={(e) => update("salary", e.target.value)}
                placeholder="e.g. ₹12 – 18 LPA" className="input" />
            </Field>
            <label className="flex items-center gap-2 text-sm select-none cursor-pointer pt-6">
              <input type="checkbox" checked={form.remote} onChange={(e) => update("remote", e.target.checked)}
                className="w-4 h-4 rounded border-input accent-[color:var(--saffron)]" />
              Remote-friendly
            </label>
          </div>
        </Section>

        <Section title="Details">
          <Field label="Tags (comma-separated)">
            <input value={form.tags} onChange={(e) => update("tags", e.target.value)}
              placeholder="React, TypeScript, B2B" className="input" />
          </Field>
          <Field label="Description" required>
            <textarea required rows={4} value={form.description} onChange={(e) => update("description", e.target.value)}
              placeholder="A short paragraph about the role and team." className="input resize-y" />
          </Field>
          <Field label="Responsibilities (one per line)">
            <textarea rows={4} value={form.responsibilities} onChange={(e) => update("responsibilities", e.target.value)}
              placeholder={"Lead design for 2 product areas\nEvolve the design system"}
              className="input resize-y font-mono text-sm" />
          </Field>
          <Field label="Requirements (one per line)">
            <textarea rows={4} value={form.requirements} onChange={(e) => update("requirements", e.target.value)}
              placeholder={"B.Tech from any tier college\nStrong communication"}
              className="input resize-y font-mono text-sm" />
          </Field>
          <Field label="Application URL (optional)">
            <input type="url" value={form.applyUrl} onChange={(e) => update("applyUrl", e.target.value)}
              placeholder="https://…" className="input" />
          </Field>
        </Section>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button type="button" onClick={() => navigate({ to: "/" })}
            className="px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Cancel
          </button>
          <button type="submit" disabled={submitting}
            className="px-6 py-3 rounded-lg text-white text-sm font-semibold shadow-md hover:shadow-lg hover:opacity-95 transition-all disabled:opacity-60"
            style={{ background: "var(--gradient-brand)" }}>
            {submitting ? "Publishing…" : "Publish opening"}
          </button>
        </div>
      </form>

      <style>{`
        .input {
          width: 100%;
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 0.75rem;
          padding: 0.7rem 0.9rem;
          font-size: 0.875rem;
          color: var(--foreground);
          outline: none;
          transition: border-color 150ms, box-shadow 150ms;
        }
        .input:focus {
          border-color: var(--saffron);
          box-shadow: 0 0 0 3px color-mix(in oklch, var(--saffron) 25%, transparent);
        }
      `}</style>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-4">
      <h2 className="font-display text-xl font-semibold border-b border-border pb-2">{title}</h2>
      {children}
    </div>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium text-foreground">
        {label}{required && <span style={{ color: "var(--saffron)" }}> *</span>}
      </span>
      {children}
    </label>
  );
}
