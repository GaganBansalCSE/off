import React, { useMemo, useState } from "react";
import { Search, SlidersHorizontal, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../lib/mockData";

const filters = [
  { id: "all", label: "All" },
  { id: "idea", label: "Idea" },
  { id: "in_progress", label: "In progress" },
  { id: "completed", label: "Completed" },
];

const stacks = ["Go", "Rust", "C++", "TypeScript", "Python", "OCaml", "WebRTC", "LLVM", "Raft"];

const Feed = () => {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [stack, setStack] = useState(null);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      if (filter !== "all" && p.status !== filter) return false;
      if (stack && !p.techStack.includes(stack)) return false;
      if (
        query &&
        !(
          p.title.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase())
        )
      )
        return false;
      return true;
    });
  }, [filter, query, stack]);

  return (
    <main className="bg-white min-h-screen" data-testid="feed-page">
      {/* Header */}
      <section className="border-b border-zinc-200 bg-zinc-50/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-end justify-between flex-wrap gap-6">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-3">
                Live · 318 projects · updated 2 min ago
              </div>
              <h1 className="font-serif text-4xl md:text-5xl tracking-tight text-zinc-900 leading-[1.05]">
                The feed
              </h1>
              <p className="mt-3 text-zinc-600 max-w-xl">
                Projects matched to your skills:{" "}
                <span className="font-mono text-sm text-zinc-800">Go</span>,{" "}
                <span className="font-mono text-sm text-zinc-800">Rust</span>,{" "}
                <span className="font-mono text-sm text-zinc-800">System Design</span>.
              </p>
            </div>
            <Link
              to="/create"
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-4 py-2.5 rounded-md transition"
              data-testid="feed-new-project-btn"
            >
              <Plus className="w-4 h-4" />
              Post a project
            </Link>
          </div>
        </div>
      </section>

      {/* Filters + search */}
      <section className="border-b border-zinc-200 sticky top-16 z-30 bg-white/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[260px]">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects, stacks, people…"
              className="w-full pl-10 pr-3 py-2.5 text-sm bg-white border border-zinc-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-colors"
              data-testid="feed-search-input"
            />
          </div>

          <div className="flex items-center gap-1 bg-zinc-100 p-1 rounded-md">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                data-testid={`filter-${f.id}`}
                className={`px-3 py-1.5 text-sm font-medium rounded transition-colors ${
                  filter === f.id
                    ? "bg-white text-zinc-900 shadow-sm"
                    : "text-zinc-600 hover:text-zinc-900"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <button className="inline-flex items-center gap-2 text-sm text-zinc-700 border border-zinc-200 hover:border-zinc-900 px-3 py-2 rounded-md transition">
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </button>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-4 flex items-center gap-1.5 flex-wrap">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 mr-2">
            Stack
          </span>
          <button
            onClick={() => setStack(null)}
            className={`font-mono text-[11px] px-2 py-0.5 rounded border transition ${
              !stack
                ? "bg-zinc-900 text-white border-zinc-900"
                : "bg-white text-zinc-700 border-zinc-200 hover:border-zinc-900"
            }`}
          >
            any
          </button>
          {stacks.map((s) => (
            <button
              key={s}
              onClick={() => setStack(s === stack ? null : s)}
              data-testid={`stack-filter-${s}`}
              className={`font-mono text-[11px] px-2 py-0.5 rounded border transition ${
                stack === s
                  ? "bg-emerald-600 text-white border-emerald-600"
                  : "bg-white text-zinc-700 border-zinc-200 hover:border-zinc-900"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="font-mono text-xs text-zinc-500 mb-5">
          Showing {filtered.length} {filtered.length === 1 ? "project" : "projects"}
        </div>
        {filtered.length === 0 ? (
          <div className="border border-dashed border-zinc-300 rounded-md py-20 text-center">
            <p className="font-serif text-2xl text-zinc-900">No matches.</p>
            <p className="text-sm text-zinc-500 mt-2">
              Try a different stack or clear the filter.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <ProjectCard key={p.id} project={p} featured />
            ))}
          </div>
        )}
      </section>
    </main>
  );
};

export default Feed;
