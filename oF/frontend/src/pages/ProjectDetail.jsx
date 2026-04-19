import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  GitBranch, Users, CheckCircle2, Circle, ArrowLeft, MessageSquare, Send, Eye, Clock,
} from "lucide-react";
import { toast } from "sonner";
import { projects, statusLabel, statusClasses } from "../lib/mockData";

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id) || projects[0];
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (message.trim().length < 40) {
      toast.error("Proposals must be at least 40 characters.");
      return;
    }
    setSubmitted(true);
    toast.success("Proposal sent to the project owner.");
  };

  const relatedProjects = projects.filter((p) => p.id !== project.id).slice(0, 3);

  return (
    <main className="bg-white min-h-screen" data-testid="project-detail-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Link
          to="/feed"
          className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 transition mb-8"
          data-testid="back-to-feed"
        >
          <ArrowLeft className="w-4 h-4" /> Back to feed
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main */}
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2 flex-wrap mb-5">
              <div
                className={`inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.15em] px-2 py-0.5 rounded border ${statusClasses(
                  project.status,
                )}`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    project.status === "in_progress"
                      ? "bg-emerald-500"
                      : project.status === "idea"
                      ? "bg-blue-500"
                      : "bg-zinc-400"
                  }`}
                />
                {statusLabel(project.status)}
              </div>
              <span className="font-mono text-[11px] text-zinc-500">
                {project.ownerCollege} · {project.createdAt}
              </span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl tracking-tight text-zinc-900 leading-[1.05]">
              {project.title}
            </h1>

            <div className="mt-8 flex items-center justify-between pt-6 border-t border-zinc-200">
              <div className="flex items-center gap-3">
                <img
                  src={project.ownerAvatar}
                  alt={project.owner}
                  className="w-10 h-10 rounded-full object-cover border border-zinc-200"
                />
                <div>
                  <div className="text-sm font-medium text-zinc-900">{project.owner}</div>
                  <div className="text-xs text-zinc-500">Owner · Responds within a day</div>
                </div>
              </div>
              <div className="flex items-center gap-4 font-mono text-xs text-zinc-500">
                <span className="inline-flex items-center gap-1.5"><Eye className="w-3.5 h-3.5" /> 1.2k views</span>
                <span className="inline-flex items-center gap-1.5"><MessageSquare className="w-3.5 h-3.5" /> {project.proposals} proposals</span>
              </div>
            </div>

            <div className="mt-10">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-3">
                Project description
              </div>
              <div className="prose prose-zinc max-w-none">
                <p className="text-zinc-700 text-base leading-relaxed">
                  {project.description}
                </p>
                <p className="text-zinc-700 text-base leading-relaxed mt-4">
                  We're treating this as a serious, sustained effort — not a
                  weekend hack. Expect weekly sync, a shared roadmap, and
                  proper PR reviews. Experience level is less important than
                  clarity of thought and follow-through.
                </p>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-3">
                  Tech stack
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((t) => (
                    <span key={t} className="font-mono text-xs text-zinc-700 bg-zinc-50 border border-zinc-200 px-2 py-1 rounded">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-3">
                  Roles open
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.rolesOpen.length === 0 ? (
                    <span className="text-sm text-zinc-500 italic font-serif">
                      All roles filled — project is shipped.
                    </span>
                  ) : (
                    project.rolesOpen.map((r) => (
                      <span key={r} className="text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-1 rounded">
                        {r}
                      </span>
                    ))
                  )}
                </div>
              </div>
            </div>

            <div className="mt-10">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-4">
                Milestones
              </div>
              <div className="border border-zinc-200 rounded-md divide-y divide-zinc-200">
                {project.milestones.map((m, i) => (
                  <div key={i} className="flex items-center gap-4 px-5 py-4">
                    {m.done ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 text-zinc-300 flex-shrink-0" />
                    )}
                    <div className="flex-1 flex items-center justify-between gap-2">
                      <span className={`text-sm ${m.done ? "text-zinc-500 line-through" : "text-zinc-900"}`}>
                        {m.title}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                        {m.done ? "done" : "todo"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Proposal form */}
            <div className="mt-12 border border-zinc-200 rounded-md p-8 bg-zinc-50/40" data-testid="proposal-form">
              <div className="flex items-start justify-between gap-6 flex-wrap">
                <div>
                  <h3 className="font-serif text-2xl text-zinc-900">
                    Submit a proposal
                  </h3>
                  <p className="mt-2 text-sm text-zinc-600 max-w-lg">
                    Tell the owner why you're a fit, what you'd own, and any
                    relevant experience. Quality over length — 3-5 sentences is
                    usually perfect.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 bg-white border border-zinc-200 px-2 py-1 rounded">
                  <Clock className="w-3 h-3" />
                  Typical reply · 14h
                </div>
              </div>

              {submitted ? (
                <div className="mt-6 p-6 bg-white border border-emerald-200 rounded-md flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-zinc-900">Proposal delivered.</div>
                    <div className="text-sm text-zinc-600 mt-1">
                      The owner has been notified. You'll get an email when they respond.
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={submit} className="mt-6 space-y-4">
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={5}
                    placeholder="I've been working with Raft for a semester — implemented a minimal Paxos variant in Go and wrote a blog on quorum reads. I'd love to own the snapshot + log compaction layer."
                    className="w-full px-4 py-3 bg-white border border-zinc-200 rounded-md text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition resize-none"
                    data-testid="proposal-textarea"
                  />
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-zinc-500">
                      {message.length} / 800 characters
                    </span>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-4 py-2.5 rounded-md transition"
                      data-testid="submit-proposal-btn"
                    >
                      <Send className="w-4 h-4" />
                      Send proposal
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24 space-y-4">
              <div className="border border-zinc-200 rounded-md p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      Team
                    </span>
                    <span className="text-sm font-medium text-zinc-900 inline-flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5" />
                      {project.teamSize} / {project.maxTeam}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      Proposals
                    </span>
                    <span className="text-sm font-medium text-zinc-900">
                      {project.proposals}
                    </span>
                  </div>
                  {project.github && (
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                        Repo
                      </span>
                      <a
                        href={`https://${project.github}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-mono text-emerald-700 hover:text-emerald-900 inline-flex items-center gap-1.5"
                      >
                        <GitBranch className="w-3.5 h-3.5" />
                        {project.github.replace("github.com/", "")}
                      </a>
                    </div>
                  )}
                </div>
                <Link
                  to={`/workspace/${project.id}`}
                  className="mt-6 block text-center bg-zinc-900 hover:bg-zinc-800 text-white text-sm font-medium px-4 py-2.5 rounded-md transition"
                  data-testid="enter-workspace-btn"
                >
                  Enter workspace
                </Link>
              </div>

              <div className="border border-dashed border-emerald-300 rounded-md p-5 bg-emerald-50/40">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-800 mb-2">
                  Pro unlocks
                </div>
                <p className="text-sm text-zinc-700 leading-relaxed">
                  Pro members can DM the owner directly and skip the proposal
                  step.{" "}
                  <Link to="/pro" className="text-emerald-800 font-medium link-underline">
                    Become Pro free
                  </Link>
                </p>
              </div>

              <div className="border border-zinc-200 rounded-md p-6">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-4">
                  Similar projects
                </div>
                <div className="space-y-4">
                  {relatedProjects.map((r) => (
                    <Link
                      key={r.id}
                      to={`/project/${r.id}`}
                      className="block group"
                    >
                      <div className="font-serif text-base text-zinc-900 group-hover:text-emerald-700 transition-colors leading-snug">
                        {r.title}
                      </div>
                      <div className="mt-1 flex items-center gap-1.5 flex-wrap">
                        {r.techStack.slice(0, 3).map((t) => (
                          <span key={t} className="font-mono text-[10px] text-zinc-600 bg-zinc-50 border border-zinc-200 px-1.5 py-0.5 rounded">
                            {t}
                          </span>
                        ))}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default ProjectDetail;
