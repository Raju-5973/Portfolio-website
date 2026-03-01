import type { Portfolio, Project } from "../types/Portfolio";
import { Briefcase, Plus, Trash2, Link, Code2 } from "lucide-react";

type Props = {
  projects: Portfolio["projects"];
  onChange: (projects: Portfolio["projects"]) => void;
};

const emptyProject: Project = {
  name: "",
  description: "",
  technologies: "",
  link: "",
};

export function ProjectsForm({ projects, onChange }: Props) {
  const updateAt = (idx: number, patch: Partial<Project>) => {
    const next = projects.map((p, i) => (i === idx ? { ...p, ...patch } : p));
    onChange(next);
  };

  const add = () => onChange([...projects, { ...emptyProject }]);
  const remove = (idx: number) => onChange(projects.filter((_, i) => i !== idx));

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
            <Briefcase className="h-5 w-5 text-cyan-400" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">Projects</h2>
            <p className="text-sm text-slate-400">Your notable work</p>
          </div>
        </div>
        <button type="button" onClick={add} className="btn btn-primary btn-sm">
          <Plus className="h-4 w-4" />
          Add Project
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-700/50 p-12 text-center">
          <div className="inline-flex p-4 rounded-full bg-slate-800/50 mb-4">
            <Briefcase className="h-8 w-8 text-slate-500" />
          </div>
          <h3 className="text-slate-300 font-medium mb-2">No projects yet</h3>
          <p className="text-slate-500 text-sm mb-4">
            Add projects to showcase your work
          </p>
          <button type="button" onClick={add} className="btn btn-primary">
            <Plus className="h-4 w-4" />
            Add Project
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {projects.map((p, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-slate-700/50 bg-slate-900/30 overflow-hidden"
            >
              <div className="flex items-center justify-between px-4 py-3 bg-slate-800/30 border-b border-slate-700/30">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-cyan-500/10 text-cyan-400 text-sm font-bold">
                    {idx + 1}
                  </span>
                  <span className="text-white font-medium">
                    {p.name || "Untitled Project"}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => remove(idx)}
                  className="btn btn-danger btn-sm"
                >
                  <Trash2 className="h-4 w-4" />
                  Remove
                </button>
              </div>

              <div className="p-4 space-y-4">
                <div>
                  <label className="label">Project Name</label>
                  <input
                    className="input"
                    value={p.name}
                    onChange={(e) => updateAt(idx, { name: e.target.value })}
                    placeholder="Task Management App"
                  />
                </div>

                <div>
                  <label className="label">Description</label>
                  <textarea
                    className="input min-h-[100px]"
                    value={p.description}
                    onChange={(e) => updateAt(idx, { description: e.target.value })}
                    placeholder="Built a full-stack task management application with real-time collaboration features. Implemented drag-and-drop interface and automated notifications."
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label flex items-center gap-2">
                      <Code2 className="h-4 w-4 text-slate-500" />
                      Technologies
                    </label>
                    <input
                      className="input"
                      value={p.technologies}
                      onChange={(e) => updateAt(idx, { technologies: e.target.value })}
                      placeholder="React, Node.js, MongoDB, Socket.io"
                    />
                  </div>

                  <div>
                    <label className="label flex items-center gap-2">
                      <Link className="h-4 w-4 text-slate-500" />
                      Live Demo / Repository
                    </label>
                    <input
                      className="input"
                      type="url"
                      value={p.link}
                      onChange={(e) => updateAt(idx, { link: e.target.value })}
                      placeholder="https://github.com/alex/taskapp"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
