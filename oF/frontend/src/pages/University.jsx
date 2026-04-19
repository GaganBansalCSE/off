import React from "react";
import { GraduationCap, Users, TrendingUp, CheckCircle2, ArrowRight, Calendar } from "lucide-react";
import { universityStats } from "../lib/mockData";

const StatTile = ({ label, value, sub }) => (
  <div className="bg-white p-6 border-r border-b border-zinc-200">
    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-2">
      {label}
    </div>
    <div className="font-serif text-4xl text-zinc-900">{value}</div>
    {sub && <div className="text-xs text-zinc-500 mt-1">{sub}</div>}
  </div>
);

const University = () => {
  return (
    <main className="bg-white min-h-screen" data-testid="university-page">
      {/* Hero */}
      <section className="border-b border-zinc-200 bg-zinc-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="inline-flex items-center gap-2 border border-zinc-700 rounded-full px-3 py-1 mb-6">
            <GraduationCap className="w-3.5 h-3.5 text-emerald-400" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-300">
              For colleges & universities
            </span>
          </div>
          <h1 className="font-serif text-5xl md:text-7xl tracking-tight leading-[1.02] max-w-4xl">
            A <em className="text-emerald-400">real</em> workspace for your minor & major projects.
          </h1>
          <p className="mt-6 text-lg text-zinc-300 max-w-2xl leading-relaxed">
            oForge for colleges gives your entire CS batch unlimited Pro access,
            a private batch-only project feed, and a faculty admin dashboard
            that finally makes project work measurable.
          </p>
          <div className="mt-10 flex items-center gap-3 flex-wrap">
            <a href="#demo" className="inline-flex items-center gap-2 bg-white hover:bg-zinc-100 text-zinc-900 text-sm font-medium px-5 py-3 rounded-md transition">
              See the dashboard demo <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#" className="inline-flex items-center gap-2 text-zinc-200 hover:text-white text-sm font-medium px-5 py-3 rounded-md border border-zinc-700 hover:border-white transition">
              Book a call with the team
            </a>
          </div>
        </div>
      </section>

      {/* How partnership works */}
      <section className="border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-4">
                How the partnership works
              </div>
              <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-zinc-900 leading-[1.05]">
                Simple, structured, actually used.
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-6 text-zinc-700 leading-relaxed">
              {[
                {
                  n: "01",
                  t: "We onboard your batch",
                  b: "Every student in the CS batch gets an oForge account with Pro enabled by default.",
                },
                {
                  n: "02",
                  t: "Projects are posted on oForge",
                  b: "Students with ideas post them as projects. Classmates see only batch-internal projects and apply with proposals.",
                },
                {
                  n: "03",
                  t: "Teams form & ship",
                  b: "Private team workspaces open — chat, Kanban, milestones, deadlines, files. Same flow as the public app, batch-scoped.",
                },
                {
                  n: "04",
                  t: "Faculty gets real visibility",
                  b: "The admin dashboard surfaces active teams, progress, participation, and completion — across every team, in real time.",
                },
              ].map((s) => (
                <div key={s.n} className="flex gap-5 pb-6 border-b border-zinc-200 last:border-0">
                  <span className="font-mono text-sm text-zinc-400 pt-1 w-8 flex-shrink-0">
                    {s.n}
                  </span>
                  <div>
                    <div className="font-serif text-2xl text-zinc-900">{s.t}</div>
                    <p className="mt-2 text-zinc-600">{s.b}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Admin dashboard demo */}
      <section id="demo" className="border-b border-zinc-200 bg-zinc-50/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="mb-10">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-3">
              Admin dashboard · live demo
            </div>
            <div className="flex items-end justify-between flex-wrap gap-4">
              <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-zinc-900 leading-tight max-w-2xl">
                {universityStats.name}
              </h2>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500 bg-white border border-zinc-200 px-3 py-1.5 rounded-md">
                <Calendar className="w-3.5 h-3.5" />
                Semester · Odd 2025
              </div>
            </div>
          </div>

          {/* KPI grid */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-px bg-zinc-200 border border-zinc-200 rounded-md overflow-hidden">
            <StatTile label="Students" value={universityStats.students} />
            <StatTile label="Teams formed" value={universityStats.teamsFormed} sub={`${Math.round((universityStats.teamsFormed/universityStats.students)*100)}% of batch`} />
            <StatTile label="Active projects" value={universityStats.activeProjects} />
            <StatTile label="Completed" value={universityStats.completed} />
            <StatTile label="Participation" value={`${universityStats.participation}%`} />
          </div>

          {/* Two panels */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 border border-zinc-200 rounded-md bg-white p-6">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                    Top projects by progress
                  </div>
                  <h3 className="mt-1 font-serif text-2xl text-zinc-900">Live team view</h3>
                </div>
                <TrendingUp className="w-4 h-4 text-emerald-700" />
              </div>
              <div className="space-y-5">
                {universityStats.topProjects.map((p) => (
                  <div key={p.title}>
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="text-sm text-zinc-900 font-medium">{p.title}</div>
                      <div className="font-mono text-[11px] text-zinc-500">
                        {p.members} members · {p.progress}%
                      </div>
                    </div>
                    <div className="h-1.5 bg-zinc-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-600 rounded-full transition-all duration-700"
                        style={{ width: `${p.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 border border-zinc-200 rounded-md bg-white p-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-4">
                Participation funnel
              </div>
              <div className="space-y-4">
                {[
                  { label: "Signed up", n: 80, pct: 100 },
                  { label: "Posted or joined", n: 74, pct: 92 },
                  { label: "Active this week", n: 62, pct: 77 },
                  { label: "Milestone shipped", n: 41, pct: 51 },
                ].map((r) => (
                  <div key={r.label} className="flex items-center gap-3">
                    <div className="w-28 text-sm text-zinc-700">{r.label}</div>
                    <div className="flex-1 h-7 bg-zinc-50 border border-zinc-200 rounded-sm relative overflow-hidden">
                      <div
                        className="absolute inset-y-0 left-0 bg-emerald-600/10 border-r border-emerald-600"
                        style={{ width: `${r.pct}%` }}
                      />
                      <div className="relative h-full flex items-center px-2 text-xs font-mono text-zinc-700">
                        {r.n} · {r.pct}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-zinc-200">
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-3">
                  Faculty alerts
                </div>
                <div className="space-y-2.5">
                  {[
                    { t: "2 teams with no activity in 7 days", c: "amber" },
                    { t: "1 team stuck at M2 — needs review", c: "amber" },
                    { t: "5 teams ahead of schedule", c: "emerald" },
                  ].map((a, i) => (
                    <div
                      key={i}
                      className={`text-xs px-3 py-2 rounded border flex items-start gap-2 ${
                        a.c === "amber"
                          ? "bg-amber-50 border-amber-200 text-amber-800"
                          : "bg-emerald-50 border-emerald-200 text-emerald-800"
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${a.c === "amber" ? "bg-amber-500" : "bg-emerald-500"}`} />
                      {a.t}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Benefits bar */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Users, t: "Every student = Pro", b: "No individual payments. One clean invoice per batch." },
              { icon: CheckCircle2, t: "Batch-scoped visibility", b: "Students only see projects from their own batch." },
              { icon: TrendingUp, t: "Measurable outcomes", b: "Completion %, participation %, and per-team health." },
            ].map((f) => (
              <div key={f.t} className="border border-zinc-200 bg-white rounded-md p-6">
                <f.icon className="w-5 h-5 text-emerald-700 mb-4" />
                <div className="font-serif text-xl text-zinc-900">{f.t}</div>
                <p className="mt-1.5 text-sm text-zinc-600 leading-relaxed">{f.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <h2 className="font-serif text-4xl md:text-6xl text-zinc-900 tracking-tight leading-[1.05] max-w-3xl mx-auto">
            Bring oForge to your batch this semester.
          </h2>
          <p className="mt-5 text-zinc-600 max-w-xl mx-auto">
            We onboard colleges in under a week. Talk to us and we'll scope it
            for your program.
          </p>
          <a
            href="mailto:colleges@oforge.app"
            className="mt-10 inline-flex items-center gap-2 bg-zinc-900 hover:bg-emerald-700 text-white text-sm font-medium px-6 py-3 rounded-md transition"
            data-testid="univ-contact-btn"
          >
            colleges@oforge.app <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </main>
  );
};

export default University;
