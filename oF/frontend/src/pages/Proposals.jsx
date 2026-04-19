import React, { useState } from "react";
import { Check, X, Clock, GraduationCap, MessageSquare } from "lucide-react";
import { toast } from "sonner";
import { proposals as seed } from "../lib/mockData";
import { Link } from "react-router-dom";

const Proposals = () => {
  const [items, setItems] = useState(seed);

  const act = (id, action) => {
    setItems((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: action } : p)),
    );
    toast.success(action === "accepted" ? "Proposal accepted. Member added to workspace." : "Proposal declined.");
  };

  return (
    <main className="bg-white min-h-screen" data-testid="proposals-page">
      <section className="border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-3">
            Owner review
          </div>
          <h1 className="font-serif text-4xl md:text-5xl tracking-tight text-zinc-900 leading-[1.05]">
            Proposals inbox
          </h1>
          <p className="mt-3 text-zinc-600 max-w-2xl">
            Review applications to your projects. Accept to add them to the
            private workspace, decline with a short note, or let them sit.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="font-mono text-xs text-zinc-500 mb-5">
          {items.filter((i) => i.status === "pending").length} pending ·{" "}
          {items.filter((i) => i.status === "accepted").length} accepted ·{" "}
          {items.filter((i) => i.status === "rejected").length} declined
        </div>
        <div className="border border-zinc-200 rounded-md divide-y divide-zinc-200">
          {items.map((p) => (
            <div
              key={p.id}
              className="p-6 flex flex-col md:flex-row md:items-start gap-5"
              data-testid={`proposal-${p.id}`}
            >
              <img
                src={p.applicantAvatar}
                alt={p.applicant}
                className="w-12 h-12 rounded-full object-cover border border-zinc-200 flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 flex-wrap">
                  <h3 className="font-serif text-xl text-zinc-900 leading-tight">
                    {p.applicant}
                  </h3>
                  {p.status === "pending" && (
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.15em] px-2 py-0.5 rounded border bg-amber-50 text-amber-800 border-amber-200">
                      <Clock className="w-3 h-3" /> Pending
                    </span>
                  )}
                  {p.status === "accepted" && (
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.15em] px-2 py-0.5 rounded border bg-emerald-50 text-emerald-700 border-emerald-200">
                      <Check className="w-3 h-3" /> Accepted
                    </span>
                  )}
                  {p.status === "rejected" && (
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.15em] px-2 py-0.5 rounded border bg-zinc-100 text-zinc-700 border-zinc-200">
                      <X className="w-3 h-3" /> Declined
                    </span>
                  )}
                </div>
                <div className="mt-1.5 flex items-center gap-4 text-sm text-zinc-500 flex-wrap">
                  <span className="inline-flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5" />
                    {p.college} · {p.year}
                  </span>
                  <span className="font-mono text-xs">{p.submittedAt}</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.skills.map((s) => (
                    <span key={s} className="font-mono text-[11px] text-zinc-700 bg-zinc-50 border border-zinc-200 px-2 py-0.5 rounded">
                      {s}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-sm text-zinc-700 leading-relaxed border-l-2 border-zinc-200 pl-4 italic font-serif">
                  {p.message}
                </p>
                <div className="mt-3 text-xs text-zinc-500">
                  For:{" "}
                  <Link to={`/project/${p.projectId}`} className="text-emerald-700 link-underline">
                    {p.projectTitle}
                  </Link>
                </div>
              </div>

              {p.status === "pending" && (
                <div className="flex md:flex-col gap-2 md:w-32 flex-shrink-0">
                  <button
                    onClick={() => act(p.id, "accepted")}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-3 py-2 rounded-md transition"
                    data-testid={`accept-${p.id}`}
                  >
                    <Check className="w-4 h-4" /> Accept
                  </button>
                  <button
                    onClick={() => act(p.id, "rejected")}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 bg-white border border-zinc-200 hover:border-zinc-900 text-zinc-700 text-sm font-medium px-3 py-2 rounded-md transition"
                    data-testid={`reject-${p.id}`}
                  >
                    <X className="w-4 h-4" /> Decline
                  </button>
                  <button className="flex-1 inline-flex items-center justify-center gap-1.5 text-zinc-600 hover:text-zinc-900 text-sm px-3 py-2 rounded-md hover:bg-zinc-50 transition">
                    <MessageSquare className="w-4 h-4" /> Reply
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Proposals;
