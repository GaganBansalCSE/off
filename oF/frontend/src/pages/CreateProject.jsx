import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { X, Plus, Info } from "lucide-react";
import { toast } from "sonner";

const CreateProject = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    techInput: "",
    tech: ["Go"],
    roleInput: "",
    roles: ["Distributed Systems Engineer"],
    status: "idea",
    maxTeam: 4,
    github: "",
    milestones: ["Spec & architecture doc"],
    milestoneInput: "",
  });

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const addTag = (listKey, inputKey) => {
    const v = form[inputKey].trim();
    if (!v) return;
    if (form[listKey].includes(v)) return;
    setForm((f) => ({ ...f, [listKey]: [...f[listKey], v], [inputKey]: "" }));
  };

  const removeTag = (listKey, val) => {
    setForm((f) => ({ ...f, [listKey]: f[listKey].filter((x) => x !== val) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.description) {
      toast.error("Title and description are required.");
      return;
    }
    if (form.description.length < 80) {
      toast.error("Description must be at least 80 characters. Be specific.");
      return;
    }
    toast.success("Project posted to the feed.");
    setTimeout(() => navigate("/feed"), 800);
  };

  return (
    <main className="bg-white min-h-screen" data-testid="create-project-page">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-3">
          New project
        </div>
        <h1 className="font-serif text-4xl md:text-5xl tracking-tight text-zinc-900 leading-[1.05]">
          Post an <em>idea</em>, find the team.
        </h1>
        <p className="mt-4 text-zinc-600 max-w-2xl">
          Be specific. The more concrete your pitch, the higher-quality the
          proposals you'll attract. Free users can have up to 2 active
          projects at a time.
        </p>

        <div className="mt-4 border border-dashed border-emerald-300 bg-emerald-50/40 rounded-md p-4 flex items-start gap-3">
          <Info className="w-4 h-4 text-emerald-700 mt-0.5 flex-shrink-0" />
          <p className="text-sm text-emerald-900">
            You have <span className="font-semibold">1 of 2</span> free project
            slots available.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-10 space-y-10">
          {/* Title */}
          <div>
            <label className="block font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-2">
              Title
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => update("title", e.target.value)}
              placeholder="e.g. Distributed KV Store with Raft"
              className="w-full px-4 py-3 font-serif text-xl bg-white border border-zinc-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition"
              data-testid="project-title-input"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-2">
              Description
            </label>
            <textarea
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              rows={6}
              placeholder="What you're building, why, what's already done, what you need. Be concrete. No 'todo apps'."
              className="w-full px-4 py-3 text-sm leading-relaxed bg-white border border-zinc-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition resize-none"
              data-testid="project-description-input"
            />
            <div className="font-mono text-[11px] text-zinc-500 mt-1.5">
              {form.description.length} chars — min 80 recommended
            </div>
          </div>

          {/* Status + Max team */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-2">
                Status
              </label>
              <div className="flex gap-1 bg-zinc-100 p-1 rounded-md">
                {[
                  { id: "idea", label: "Idea" },
                  { id: "in_progress", label: "In progress" },
                  { id: "completed", label: "Completed" },
                ].map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => update("status", s.id)}
                    className={`flex-1 px-3 py-1.5 text-sm font-medium rounded transition ${
                      form.status === s.id
                        ? "bg-white text-zinc-900 shadow-sm"
                        : "text-zinc-600 hover:text-zinc-900"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-2">
                Max team size — {form.maxTeam}
              </label>
              <input
                type="range"
                min="2"
                max="8"
                value={form.maxTeam}
                onChange={(e) => update("maxTeam", parseInt(e.target.value))}
                className="w-full accent-emerald-600"
                data-testid="project-maxteam-slider"
              />
            </div>
          </div>

          {/* Tech stack */}
          <div>
            <label className="block font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-2">
              Tech stack required
            </label>
            <div className="flex flex-wrap gap-1.5 mb-3">
              {form.tech.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1.5 font-mono text-xs bg-zinc-900 text-white px-2.5 py-1 rounded"
                >
                  {t}
                  <button type="button" onClick={() => removeTag("tech", t)} aria-label={`Remove ${t}`}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={form.techInput}
                onChange={(e) => update("techInput", e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addTag("tech", "techInput");
                  }
                }}
                placeholder="Rust, gRPC, Raft…"
                className="flex-1 px-3 py-2 text-sm font-mono bg-white border border-zinc-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition"
                data-testid="project-tech-input"
              />
              <button
                type="button"
                onClick={() => addTag("tech", "techInput")}
                className="inline-flex items-center gap-1 border border-zinc-200 hover:border-zinc-900 px-3 py-2 rounded-md text-sm transition"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </div>
          </div>

          {/* Roles */}
          <div>
            <label className="block font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-2">
              Roles open
            </label>
            <div className="flex flex-wrap gap-1.5 mb-3">
              {form.roles.map((r) => (
                <span
                  key={r}
                  className="inline-flex items-center gap-1.5 text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded"
                >
                  {r}
                  <button type="button" onClick={() => removeTag("roles", r)} aria-label={`Remove ${r}`}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={form.roleInput}
                onChange={(e) => update("roleInput", e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addTag("roles", "roleInput");
                  }
                }}
                placeholder="Backend systems engineer…"
                className="flex-1 px-3 py-2 text-sm bg-white border border-zinc-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition"
                data-testid="project-role-input"
              />
              <button
                type="button"
                onClick={() => addTag("roles", "roleInput")}
                className="inline-flex items-center gap-1 border border-zinc-200 hover:border-zinc-900 px-3 py-2 rounded-md text-sm transition"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </div>
          </div>

          {/* Milestones */}
          <div>
            <label className="block font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-2">
              Milestones
            </label>
            <div className="border border-zinc-200 rounded-md divide-y divide-zinc-200 mb-3">
              {form.milestones.map((m, i) => (
                <div key={i} className="flex items-center justify-between px-4 py-3">
                  <span className="text-sm text-zinc-800">
                    <span className="font-mono text-zinc-400 mr-2">M{i + 1}</span>
                    {m}
                  </span>
                  <button type="button" onClick={() => removeTag("milestones", m)} className="text-zinc-400 hover:text-zinc-900">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={form.milestoneInput}
                onChange={(e) => update("milestoneInput", e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addTag("milestones", "milestoneInput");
                  }
                }}
                placeholder="Spec + architecture doc"
                className="flex-1 px-3 py-2 text-sm bg-white border border-zinc-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition"
              />
              <button
                type="button"
                onClick={() => addTag("milestones", "milestoneInput")}
                className="inline-flex items-center gap-1 border border-zinc-200 hover:border-zinc-900 px-3 py-2 rounded-md text-sm transition"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </div>
          </div>

          {/* Github */}
          <div>
            <label className="block font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-2">
              GitHub (optional)
            </label>
            <input
              type="text"
              value={form.github}
              onChange={(e) => update("github", e.target.value)}
              placeholder="github.com/your-handle/repo"
              className="w-full px-4 py-3 text-sm font-mono bg-white border border-zinc-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition"
              data-testid="project-github-input"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-6 border-t border-zinc-200">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="text-sm font-medium text-zinc-700 hover:text-zinc-900 px-4 py-2.5 rounded-md transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-6 py-2.5 rounded-md transition"
              data-testid="submit-create-project"
            >
              Publish to feed
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default CreateProject;
