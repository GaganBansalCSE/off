import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Users,
  MessageSquare,
  GitBranch,
  CheckCircle2,
  Sparkles,
  GraduationCap,
  BookOpen,
  ShieldCheck,
  Code2,
  Hash,
} from "lucide-react";
import { projects } from "../lib/mockData";

const stats = [
  { label: "Colleges represented", value: "42" },
  { label: "Active projects", value: "318" },
  { label: "Proposals this month", value: "1.2k" },
  { label: "Average team size", value: "3.4" },
];

const colleges = [
  "IIT Bombay", "BITS Pilani", "IIIT Hyderabad", "NIT Trichy",
  "IIT Delhi", "VIT Vellore", "IIT Kanpur", "DTU Delhi",
  "IIIT Bangalore", "IIT Madras", "NIT Surathkal", "IIT Kharagpur",
];

const Landing = () => {
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 2);

  return (
    <main data-testid="landing-page" className="bg-white">
      {/* Hero */}
      <section className="relative border-b border-zinc-200 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-60 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 md:pt-28 md:pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 reveal-up">
              <div className="inline-flex items-center gap-2 border border-zinc-300 rounded-full px-3 py-1 mb-8 bg-white">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-700">
                  Beta — early access open
                </span>
              </div>

              <h1 className="font-serif text-[44px] sm:text-6xl lg:text-[76px] leading-[1.02] tracking-tight text-zinc-900">
                Find the right{" "}
                <span className="italic text-emerald-700">teammates</span>.
                <br />
                Build the{" "}
                <span className="underline decoration-zinc-300 decoration-[3px] underline-offset-[10px]">
                  projects
                </span>{" "}
                that matter.
              </h1>

              <p className="mt-8 max-w-xl text-lg text-zinc-600 leading-relaxed">
                oForge is a collaboration workspace for engineering students
                who want to ship non-trivial software together — not another
                todo app. Skill-matched feeds, proposal-gated teams, a built-in
                learning hub. Free forever.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <Link
                  to="/feed"
                  className="group inline-flex items-center gap-2 bg-zinc-900 hover:bg-emerald-700 text-white text-sm font-medium px-5 py-3 rounded-md transition-colors"
                  data-testid="hero-enter-feed-btn"
                >
                  Enter the feed
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
                </Link>
                <Link
                  to="/create"
                  className="inline-flex items-center gap-2 bg-white border border-zinc-300 hover:border-zinc-900 text-zinc-900 text-sm font-medium px-5 py-3 rounded-md transition-colors"
                  data-testid="hero-create-btn"
                >
                  Post a project
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="mt-10 flex items-center gap-6">
                <div className="flex -space-x-2">
                  {projects.slice(0, 5).map((p) => (
                    <img
                      key={p.id}
                      src={p.ownerAvatar}
                      alt={p.owner}
                      className="w-8 h-8 rounded-full border-2 border-white object-cover"
                    />
                  ))}
                </div>
                <div className="text-sm text-zinc-600">
                  <span className="font-semibold text-zinc-900">2,400+</span>{" "}
                  engineers across{" "}
                  <span className="font-semibold text-zinc-900">42</span>{" "}
                  colleges, shipping.
                </div>
              </div>
            </div>

            {/* Editorial project preview card */}
            <div className="lg:col-span-5 reveal-up" style={{ animationDelay: "150ms" }}>
              <div className="relative">
                <div className="absolute -top-4 -right-4 w-full h-full border border-zinc-900 rounded-md pointer-events-none" />
                <div className="relative bg-white border border-zinc-200 rounded-md overflow-hidden">
                  <div className="flex items-center justify-between px-5 py-3 border-b border-zinc-200 bg-zinc-50/50">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-zinc-300" />
                      <span className="w-2.5 h-2.5 rounded-full bg-zinc-300" />
                      <span className="w-2.5 h-2.5 rounded-full bg-zinc-300" />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      oforge.app / project / 0x3f1
                    </span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.15em] px-2 py-0.5 rounded border bg-emerald-50 text-emerald-700 border-emerald-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        In progress
                      </span>
                      <span className="font-mono text-[11px] text-zinc-400">
                        IIT Bombay · 2d ago
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl text-zinc-900 leading-snug">
                      Distributed KV Store with Raft
                    </h3>
                    <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
                      Go + Raft + gRPC. Single-node engine exists — need
                      cluster coordinator & Python load harness.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {["Go", "Raft", "gRPC", "etcd"].map((t) => (
                        <span
                          key={t}
                          className="font-mono text-[11px] text-zinc-700 bg-zinc-50 border border-zinc-200 px-2 py-0.5 rounded"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="mt-5 pt-4 border-t border-dashed border-zinc-200">
                      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-2">
                        Roles open
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        <span className="text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                          Distributed Systems Engineer
                        </span>
                        <span className="text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                          Python / Load testing
                        </span>
                      </div>
                    </div>
                    <div className="mt-5 flex items-center justify-between pt-4 border-t border-zinc-200">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={projects[0].ownerAvatar}
                          alt="owner"
                          className="w-6 h-6 rounded-full object-cover border border-zinc-200"
                        />
                        <span className="text-xs font-medium text-zinc-800">
                          Aarav Mehta
                        </span>
                      </div>
                      <button className="text-xs font-mono text-emerald-700 hover:text-emerald-900 transition">
                        Propose →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats strip */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-zinc-200 border border-zinc-200 rounded-md overflow-hidden">
            {stats.map((s) => (
              <div key={s.label} className="bg-white p-6">
                <div className="font-serif text-3xl md:text-4xl text-zinc-900">
                  {s.value}
                </div>
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mt-1">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Logo cloud marquee */}
      <section className="border-b border-zinc-200 py-10 overflow-hidden">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 text-center mb-6">
          Builders from
        </div>
        <div className="relative flex overflow-hidden mask-linear">
          <div className="flex animate-marquee whitespace-nowrap">
            {[...colleges, ...colleges].map((c, i) => (
              <span
                key={i}
                className="font-serif text-xl md:text-2xl text-zinc-400 hover:text-zinc-900 px-8 italic transition-colors"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Manifesto / The Problem */}
      <section className="border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-4">
                § 01 — Thesis
              </div>
              <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-zinc-900 leading-[1.05]">
                Good ideas die in <em>WhatsApp groups</em>.
              </h2>
            </div>
            <div className="lg:col-span-7 lg:col-start-6 space-y-6 text-zinc-700 text-lg leading-relaxed">
              <p>
                Every engineering student has had this moment — you sketch out
                a real project idea, something non-trivial, and then realise
                you don't know a single person at your college who has the
                skills <em>and</em> the seriousness to build it with you.
              </p>
              <p>
                College groups are limited by branch and batch. Discord servers
                are chaotic and temporary. Hackathons are once-in-a-while.
                Reddit threads vanish. So the idea dies.
              </p>
              <p className="font-serif italic text-2xl text-zinc-900 border-l-2 border-emerald-600 pl-5 py-1">
                oForge is a small, opinionated attempt to fix this — a place
                where engineering students find the right collaborators by
                skill, filter out the spam, and actually ship.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-14">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-4">
                § 02 — How it works
              </div>
              <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-zinc-900 leading-[1.05] max-w-2xl">
                A complete workspace, from idea to <em>shipped</em>.
              </h2>
            </div>
            <Link
              to="/feed"
              className="text-sm font-medium text-zinc-900 link-underline"
            >
              See live projects →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-200 border border-zinc-200 rounded-md overflow-hidden">
            {[
              {
                step: "01",
                icon: Code2,
                title: "Skill-first profile",
                body: "Tag your stack, college, year. This becomes the basis of every match.",
              },
              {
                step: "02",
                icon: Hash,
                title: "Feed by skill",
                body: "A clean feed of live projects that match your stack. No algorithmic noise.",
              },
              {
                step: "03",
                icon: MessageSquare,
                title: "Proposal, not spam",
                body: "Submit a short pitch. Owner reviews. Keeps teams serious and lean.",
              },
              {
                step: "04",
                icon: GitBranch,
                title: "Team workspace",
                body: "Private chat, Kanban, file share, deadlines. Everything you need to ship.",
              },
            ].map((s) => (
              <div
                key={s.step}
                className="bg-white p-8 hover:bg-zinc-50/60 transition-colors"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                    {s.step}
                  </span>
                  <s.icon className="w-4 h-4 text-zinc-400" />
                </div>
                <h3 className="font-serif text-2xl text-zinc-900 leading-tight">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm text-zinc-600 leading-relaxed">
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <section className="border-b border-zinc-200 bg-zinc-50/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-4">
                § 03 — Live on the feed
              </div>
              <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-zinc-900 leading-[1.05] max-w-2xl">
                Real projects. No <em className="text-zinc-400 not-italic line-through">todo apps</em>.
              </h2>
            </div>
            <Link to="/feed" className="text-sm font-medium text-zinc-900 link-underline">
              Browse all 318 projects →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredProjects.map((p) => (
              <Link
                key={p.id}
                to={`/project/${p.id}`}
                className="group block bg-white border border-zinc-200 hover:border-zinc-900 rounded-md p-8 transition-colors"
                data-testid={`featured-${p.id}`}
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                    {p.ownerCollege}
                  </span>
                  <span className="font-mono text-[11px] text-zinc-400">
                    {p.proposals} proposals
                  </span>
                </div>
                <h3 className="font-serif text-3xl text-zinc-900 leading-tight group-hover:text-emerald-700 transition-colors">
                  {p.title}
                </h3>
                <p className="mt-4 text-base text-zinc-600 leading-relaxed">
                  {p.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {p.techStack.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[11px] text-zinc-700 bg-zinc-50 border border-zinc-200 px-2 py-0.5 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-8 flex items-center justify-between pt-6 border-t border-zinc-200">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={p.ownerAvatar}
                      alt={p.owner}
                      className="w-8 h-8 rounded-full object-cover border border-zinc-200"
                    />
                    <div>
                      <div className="text-sm font-medium text-zinc-900">{p.owner}</div>
                      <div className="text-xs text-zinc-500">Owner · {p.year || "3rd year"}</div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-zinc-400 group-hover:text-emerald-700 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Pro Upgrade */}
      <section className="border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-4">
                § 04 — The Pro flywheel
              </div>
              <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-zinc-900 leading-[1.05]">
                Upgrade to Pro by <em>contributing</em>, not paying.
              </h2>
              <p className="mt-6 text-lg text-zinc-600 leading-relaxed">
                Submit a blog, a system design writeup, or a project case
                study. Our team (and AI) reviews it for quality. Accepted →
                your account becomes Pro, forever. Free.
              </p>
              <Link
                to="/pro"
                className="mt-8 inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-5 py-3 rounded-md transition"
                data-testid="pro-learn-more-btn"
              >
                <Sparkles className="w-4 h-4" />
                How the Pro flywheel works
              </Link>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { title: "Unlimited projects", body: "Create & join as many as you can actually ship.", icon: GitBranch },
                  { title: "Direct-message owners", body: "Skip proposals, DM owners with context straight away.", icon: MessageSquare },
                  { title: "Featured placement", body: "Your projects rise to the top of the feed.", icon: Sparkles },
                  { title: "Project analytics", body: "See who viewed, who clicked github, conversion on proposals.", icon: CheckCircle2 },
                ].map((f) => (
                  <div
                    key={f.title}
                    className="border border-zinc-200 bg-white rounded-md p-6"
                  >
                    <f.icon className="w-5 h-5 text-emerald-700 mb-4" />
                    <div className="font-serif text-lg text-zinc-900">
                      {f.title}
                    </div>
                    <p className="text-sm text-zinc-600 mt-1.5 leading-relaxed">
                      {f.body}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-4 border border-dashed border-emerald-300 bg-emerald-50/50 rounded-md p-5 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-700 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-emerald-900 leading-relaxed">
                  <span className="font-semibold">Free forever, no paywalls.</span>{" "}
                  The Pro tier is community-earned. Best builders rise naturally —
                  best content gets seen.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* University B2B */}
      <section className="border-b border-zinc-200 bg-zinc-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400 mb-4">
                § 05 — For colleges & universities
              </div>
              <h2 className="font-serif text-4xl md:text-5xl tracking-tight leading-[1.05]">
                Run your minor & major projects on <em className="text-emerald-400">oForge</em>.
              </h2>
              <p className="mt-6 text-lg text-zinc-300 leading-relaxed max-w-xl">
                We partner with colleges directly. Your batch gets unlimited
                Pro, a private project space visible only to them, and an
                admin dashboard that finally gives faculty visibility into how
                student teams actually form, collaborate, and ship.
              </p>
              <div className="mt-10 space-y-4">
                {[
                  "Entire batch gets Pro automatically",
                  "Students only see projects from their batch",
                  "Faculty dashboard for teams, progress, completion",
                  "Structured, trackable minor/major project delivery",
                ].map((l) => (
                  <div key={l} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <span className="text-zinc-200">{l}</span>
                  </div>
                ))}
              </div>
              <Link
                to="/university"
                className="mt-10 inline-flex items-center gap-2 bg-white hover:bg-zinc-100 text-zinc-900 text-sm font-medium px-5 py-3 rounded-md transition"
                data-testid="university-cta-btn"
              >
                <GraduationCap className="w-4 h-4" />
                View admin dashboard demo
              </Link>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-md overflow-hidden border border-zinc-700">
                <img
                  src="https://images.unsplash.com/photo-1576495199011-eb94736d05d6?crop=entropy&cs=srgb&fm=jpg&w=1200&q=85"
                  alt="University building"
                  className="w-full h-80 object-cover grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-400 mb-2">
                    Case study — in progress
                  </div>
                  <div className="font-serif text-2xl italic">
                    “80 students. 18 teams. 22 live projects. In one semester.”
                  </div>
                  <div className="font-mono text-xs text-zinc-400 mt-2">
                    — VIT Vellore, CS Batch 2025
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Hub teaser */}
      <section className="border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12">
            <div className="lg:col-span-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-4">
                § 06 — Learning hub
              </div>
              <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-zinc-900 leading-[1.05]">
                System design, DSA, DevOps — <em>written by builders</em>.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <Link to="/hub" className="text-sm font-medium text-zinc-900 link-underline inline-flex items-center gap-1">
                <BookOpen className="w-4 h-4" />
                Open learning hub →
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Why Linearizability Is Not What You Think",
                cat: "Distributed Systems",
                time: "11 min",
                author: "Aarav Mehta",
              },
              {
                title: "A Minimal HNSW From Scratch in 300 Lines of C++",
                cat: "Vector Search",
                time: "18 min",
                author: "Kabir Shah",
              },
              {
                title: "Type Inference: The Two-Phase Algorithm W",
                cat: "Compilers",
                time: "22 min",
                author: "Meera Iyer",
              },
            ].map((b) => (
              <Link
                key={b.title}
                to="/hub"
                className="group block border border-zinc-200 hover:border-zinc-900 rounded-md p-6 bg-white transition-colors"
              >
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-700 mb-3">
                  {b.cat}
                </div>
                <h3 className="font-serif text-xl text-zinc-900 leading-snug group-hover:text-emerald-700 transition-colors">
                  {b.title}
                </h3>
                <div className="mt-8 pt-4 border-t border-zinc-200 flex items-center justify-between text-xs text-zinc-500 font-mono">
                  <span>{b.author}</span>
                  <span>{b.time} read</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 text-center">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-6">
            Built by students. For students. Forever free.
          </div>
          <h2 className="font-serif text-5xl md:text-7xl tracking-tight text-zinc-900 leading-[1.02] max-w-4xl mx-auto">
            Your next real project starts with the right{" "}
            <em className="text-emerald-700">two people</em>.
          </h2>
          <div className="mt-10 flex items-center justify-center gap-3 flex-wrap">
            <Link
              to="/feed"
              className="inline-flex items-center gap-2 bg-zinc-900 hover:bg-emerald-700 text-white text-sm font-medium px-6 py-3 rounded-md transition"
              data-testid="final-cta-feed-btn"
            >
              Enter the feed
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/create"
              className="inline-flex items-center gap-2 bg-white border border-zinc-300 hover:border-zinc-900 text-zinc-900 text-sm font-medium px-6 py-3 rounded-md transition"
            >
              Post your project
            </Link>
          </div>
          <div className="mt-16 flex items-center justify-center gap-2 text-xs text-zinc-500 font-mono">
            <Users className="w-3 h-3" />
            <span>2,400+ engineers already on the waitlist</span>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Landing;
