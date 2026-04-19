import React from "react";
import { Link } from "react-router-dom";
import { Users, GitBranch, Star, ArrowUpRight } from "lucide-react";
import { statusLabel, statusClasses } from "../lib/mockData";

const ProjectCard = ({ project, featured = false }) => {
  return (
    <Link
      to={`/project/${project.id}`}
      className="group relative block border border-zinc-200 bg-white hover:border-zinc-900 transition-colors duration-300 rounded-md"
      data-testid={`project-card-${project.id}`}
    >
      {project.featured && featured && (
        <div className="absolute -top-px -left-px flex items-center gap-1 bg-zinc-900 text-white font-mono text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 rounded-tl-md rounded-br-md">
          <Star className="w-3 h-3" strokeWidth={2.5} />
          Featured
        </div>
      )}

      <div className="p-6">
        <div className="flex items-center justify-between gap-2 mb-4">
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
          <span className="font-mono text-[11px] text-zinc-400">
            {project.createdAt}
          </span>
        </div>

        <h3 className="font-serif text-xl md:text-[22px] leading-snug tracking-tight text-zinc-900 group-hover:text-emerald-700 transition-colors">
          {project.title}
        </h3>

        <p className="mt-2 text-sm text-zinc-600 leading-relaxed line-clamp-2">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 5).map((t) => (
            <span
              key={t}
              className="font-mono text-[11px] text-zinc-700 bg-zinc-50 border border-zinc-200 px-2 py-0.5 rounded"
            >
              {t}
            </span>
          ))}
        </div>

        {project.rolesOpen.length > 0 && (
          <div className="mt-5 pt-4 border-t border-dashed border-zinc-200">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-2">
              Roles open
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.rolesOpen.map((r) => (
                <span
                  key={r}
                  className="text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded"
                >
                  {r}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-5 flex items-center justify-between pt-4 border-t border-zinc-200">
          <div className="flex items-center gap-2.5">
            <img
              src={project.ownerAvatar}
              alt={project.owner}
              className="w-6 h-6 rounded-full object-cover border border-zinc-200"
            />
            <div className="flex flex-col">
              <span className="text-xs font-medium text-zinc-800 leading-tight">
                {project.owner}
              </span>
              <span className="text-[11px] text-zinc-500 leading-tight">
                {project.ownerCollege}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3 text-xs text-zinc-500 font-mono">
            <span className="inline-flex items-center gap-1">
              <Users className="w-3 h-3" />
              {project.teamSize}/{project.maxTeam}
            </span>
            {project.github && (
              <span className="inline-flex items-center gap-1">
                <GitBranch className="w-3 h-3" />
                repo
              </span>
            )}
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-emerald-700 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProjectCard;
