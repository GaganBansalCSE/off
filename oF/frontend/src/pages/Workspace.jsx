import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Send, Paperclip, Hash, Users, Calendar, Settings, ArrowLeft, Lock, Sparkles,
} from "lucide-react";
import { projects, chatMessages as seed, kanbanColumns } from "../lib/mockData";

const Workspace = () => {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id) || projects[0];
  const [tab, setTab] = useState("chat");
  const [messages, setMessages] = useState(seed);
  const [input, setInput] = useState("");

  const send = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setMessages((m) => [
      ...m,
      {
        id: `m_${Date.now()}`,
        author: "Aarav Mehta",
        role: "owner",
        avatar:
          "https://images.unsplash.com/photo-1544717305-2782549b5136?crop=entropy&cs=srgb&fm=jpg&w=128&q=80",
        time: "now",
        text: input,
      },
    ]);
    setInput("");
  };

  return (
    <main className="bg-white min-h-screen" data-testid="workspace-page">
      {/* Workspace header */}
      <section className="border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link
            to={`/project/${project.id}`}
            className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 transition mb-4"
          >
            <ArrowLeft className="w-4 h-4" /> Back to project
          </Link>
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Lock className="w-3.5 h-3.5 text-zinc-400" />
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                  Private workspace · Team of {project.teamSize}
                </span>
              </div>
              <h1 className="font-serif text-3xl md:text-4xl tracking-tight text-zinc-900 leading-tight">
                {project.title}
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex -space-x-1.5">
                {projects.slice(0, 3).map((p) => (
                  <img
                    key={p.id}
                    src={p.ownerAvatar}
                    alt=""
                    className="w-8 h-8 rounded-full border-2 border-white object-cover"
                  />
                ))}
              </div>
              <button
                className="inline-flex items-center justify-center h-9 w-9 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50 rounded-md transition"
                aria-label="Settings"
              >
                <Settings className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="mt-6 flex items-center gap-1 border-b border-zinc-200 -mb-px">
            {[
              { id: "chat", label: "Chat", icon: Hash },
              { id: "kanban", label: "Kanban", icon: Calendar, pro: true },
              { id: "files", label: "Files", icon: Paperclip },
              { id: "team", label: "Team", icon: Users },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                data-testid={`workspace-tab-${t.id}`}
                className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                  tab === t.id
                    ? "border-emerald-600 text-zinc-900"
                    : "border-transparent text-zinc-500 hover:text-zinc-900"
                }`}
              >
                <t.icon className="w-4 h-4" />
                {t.label}
                {t.pro && (
                  <span className="ml-1 text-[9px] font-mono uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded">
                    Pro
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Content */}
      {tab === "chat" && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-9 flex flex-col h-[calc(100vh-260px)] border border-zinc-200 rounded-md">
            <div className="px-5 py-3 border-b border-zinc-200 flex items-center justify-between bg-zinc-50/40">
              <div className="flex items-center gap-2">
                <Hash className="w-4 h-4 text-zinc-500" />
                <span className="font-mono text-sm font-medium text-zinc-800">#general</span>
              </div>
              <span className="font-mono text-[11px] text-zinc-500">4 members online</span>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {messages.map((m) => (
                <div key={m.id} className="flex gap-3 slide-in">
                  <img
                    src={m.avatar}
                    alt={m.author}
                    className="w-8 h-8 rounded-full object-cover border border-zinc-200 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-2">
                      <span className="font-medium text-sm text-zinc-900">{m.author}</span>
                      {m.role === "owner" && (
                        <span className="font-mono text-[9px] uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 rounded">
                          owner
                        </span>
                      )}
                      <span className="font-mono text-[11px] text-zinc-400">{m.time}</span>
                    </div>
                    <p className="mt-1 text-sm text-zinc-700 leading-relaxed">{m.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <form onSubmit={send} className="border-t border-zinc-200 px-4 py-3 flex items-center gap-2">
              <button type="button" className="h-9 w-9 inline-flex items-center justify-center text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50 rounded-md transition">
                <Paperclip className="w-4 h-4" />
              </button>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Message #general"
                className="flex-1 px-3 py-2 text-sm bg-white border border-zinc-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition"
                data-testid="chat-input"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 bg-zinc-900 hover:bg-emerald-700 text-white text-sm font-medium px-4 py-2 rounded-md transition"
                data-testid="chat-send-btn"
              >
                <Send className="w-3.5 h-3.5" />
                Send
              </button>
            </form>
          </div>

          <aside className="lg:col-span-3 space-y-4">
            <div className="border border-zinc-200 rounded-md">
              <div className="px-4 py-3 border-b border-zinc-200 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                Team
              </div>
              <div className="divide-y divide-zinc-100">
                {[
                  { name: "Aarav Mehta", role: "Owner", on: true },
                  { name: "Siddharth Kapoor", role: "Systems", on: true },
                  { name: "Neha Verma", role: "Benchmarks", on: true },
                  { name: "Ishan Roy", role: "Docs", on: false },
                ].map((m) => (
                  <div key={m.name} className="px-4 py-2.5 flex items-center justify-between">
                    <div>
                      <div className="text-sm text-zinc-900">{m.name}</div>
                      <div className="text-[11px] text-zinc-500 font-mono">{m.role}</div>
                    </div>
                    <span className={`w-2 h-2 rounded-full ${m.on ? "bg-emerald-500" : "bg-zinc-300"}`} />
                  </div>
                ))}
              </div>
            </div>
            <div className="border border-dashed border-emerald-300 bg-emerald-50/40 rounded-md p-4">
              <div className="flex items-center gap-1.5 mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-800">
                <Sparkles className="w-3 h-3" /> Pro feature
              </div>
              <p className="text-sm text-zinc-700 leading-relaxed">
                Auto-email deadline reminders to the whole team 24h before each milestone.
              </p>
            </div>
          </aside>
        </section>
      )}

      {tab === "kanban" && (
        <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {kanbanColumns.map((col) => (
              <div key={col.id} className="bg-zinc-50/60 border border-zinc-200 rounded-md p-3">
                <div className="flex items-center justify-between px-2 py-2 mb-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-600">
                    {col.title}
                  </span>
                  <span className="text-[11px] font-mono text-zinc-400">{col.cards.length}</span>
                </div>
                <div className="space-y-2">
                  {col.cards.map((c) => (
                    <div key={c.id} className="bg-white border border-zinc-200 rounded-md p-3 hover:border-zinc-900 transition-colors cursor-pointer">
                      <div className="text-sm text-zinc-900 leading-snug">{c.title}</div>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="font-mono text-[10px] text-emerald-800 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded">
                          {c.tag}
                        </span>
                        <span className="font-mono text-[10px] text-zinc-500">{c.assignee}</span>
                      </div>
                    </div>
                  ))}
                  <button className="w-full text-left text-xs text-zinc-500 hover:text-zinc-900 px-2 py-1.5 border border-dashed border-zinc-300 hover:border-zinc-900 rounded-md transition">
                    + add card
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {tab === "files" && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="border border-zinc-200 rounded-md divide-y divide-zinc-200">
            {[
              { name: "architecture.md", by: "Aarav", size: "8 KB", time: "2d ago" },
              { name: "raft-election.pdf", by: "Siddharth", size: "412 KB", time: "1d ago" },
              { name: "bench-report-v2.csv", by: "Neha", size: "2.1 MB", time: "3h ago" },
              { name: "wire-proto.proto", by: "Aarav", size: "3 KB", time: "2h ago" },
            ].map((f) => (
              <div key={f.name} className="px-5 py-4 flex items-center justify-between hover:bg-zinc-50/40 transition">
                <div className="flex items-center gap-3">
                  <Paperclip className="w-4 h-4 text-zinc-400" />
                  <span className="text-sm font-mono text-zinc-900">{f.name}</span>
                </div>
                <div className="text-xs font-mono text-zinc-500 flex items-center gap-4">
                  <span>{f.size}</span>
                  <span>{f.by}</span>
                  <span>{f.time}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {tab === "team" && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: "Aarav Mehta", role: "Owner · Systems", college: "IIT Bombay", skills: ["Go", "Raft"] },
            { name: "Siddharth Kapoor", role: "Consensus", college: "IIT Kanpur", skills: ["Go", "Paxos"] },
            { name: "Neha Verma", role: "Benchmarking", college: "DTU Delhi", skills: ["Python", "k6"] },
          ].map((m) => (
            <div key={m.name} className="border border-zinc-200 rounded-md p-6">
              <h3 className="font-serif text-xl text-zinc-900">{m.name}</h3>
              <div className="text-sm text-zinc-500 mt-0.5">{m.role}</div>
              <div className="mt-2 text-xs text-zinc-500">{m.college}</div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {m.skills.map((s) => (
                  <span key={s} className="font-mono text-[11px] text-zinc-700 bg-zinc-50 border border-zinc-200 px-2 py-0.5 rounded">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </section>
      )}
    </main>
  );
};

export default Workspace;
