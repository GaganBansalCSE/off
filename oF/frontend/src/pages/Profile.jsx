import React from "react";
import { Link } from "react-router-dom";
import { Github, GraduationCap, Mail, Sparkles, Calendar, Inbox } from "lucide-react";
import { currentUser, projects } from "../lib/mockData";
import ProjectCard from "../components/ProjectCard";

const Profile = () => {
  const owned = projects.filter((p) => p.owner === currentUser.name);
  const joined = projects.filter((p) => p.id === "p_003");

  return (
    <main className="bg-white min-h-screen" data-testid="profile-page">
      {/* Header */}
      <section className="border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-start gap-6 flex-wrap">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-24 h-24 rounded-md object-cover border border-zinc-200"
            />
            <div className="flex-1 min-w-[280px]">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-2">
                @{currentUser.handle}
              </div>
              <h1 className="font-serif text-4xl md:text-5xl tracking-tight text-zinc-900 leading-tight">
                {currentUser.name}
              </h1>
              <div className="mt-3 flex items-center gap-5 flex-wrap text-sm text-zinc-600">
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4" />
                  {currentUser.college} · {currentUser.branch}, {currentUser.year}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <Github className="w-4 h-4" />
                  {currentUser.github}
                </span>
              </div>
              <p className="mt-5 text-zinc-700 leading-relaxed max-w-2xl">
                {currentUser.bio}
              </p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {currentUser.skills.map((s) => (
                  <span key={s} className="font-mono text-xs text-zinc-700 bg-zinc-50 border border-zinc-200 px-2 py-1 rounded">
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-2 items-end">
              <div className="flex items-center gap-1.5 border border-zinc-200 rounded-md px-3 py-1.5 text-xs font-mono text-zinc-600">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                Free plan
              </div>
              <Link
                to="/pro"
                className="inline-flex items-center gap-1.5 text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 hover:border-emerald-600 px-3 py-1.5 rounded-md transition"
                data-testid="upgrade-pro-link"
              >
                <Sparkles className="w-3.5 h-3.5" /> Earn Pro for free
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-zinc-200 bg-zinc-50/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-zinc-200">
            {[
              { label: "Projects created", value: `${currentUser.projectsCreated} / 2`, icon: Calendar },
              { label: "Projects joined", value: `${currentUser.projectsJoined} / 2`, icon: Inbox },
              { label: "Proposals sent", value: "4", icon: Mail },
              { label: "Acceptance rate", value: "75%", icon: Sparkles },
            ].map((s) => (
              <div key={s.label} className="bg-white p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                    {s.label}
                  </span>
                  <s.icon className="w-4 h-4 text-zinc-400" />
                </div>
                <div className="font-serif text-3xl text-zinc-900">{s.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8 flex-wrap gap-3">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-2">
              Projects you own
            </div>
            <h2 className="font-serif text-3xl text-zinc-900">Owned projects</h2>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/proposals"
              className="inline-flex items-center gap-2 text-sm bg-white border border-zinc-200 hover:border-zinc-900 text-zinc-800 px-3.5 py-2 rounded-md transition"
              data-testid="go-to-proposals-btn"
            >
              <Inbox className="w-4 h-4" />
              Proposals inbox (3)
            </Link>
            <Link
              to="/create"
              className="inline-flex items-center gap-2 text-sm bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2 rounded-md transition"
            >
              New project
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {owned.map((p) => (
            <ProjectCard key={p.id} project={p} featured />
          ))}
        </div>

        <div className="mt-16 mb-6">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-2">
            Projects you're on
          </div>
          <h2 className="font-serif text-3xl text-zinc-900">Joined projects</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {joined.map((p) => (
            <ProjectCard key={p.id} project={p} featured />
          ))}
        </div>
      </section>
    </main>
  );
};

export default Profile;
