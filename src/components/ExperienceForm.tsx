import type { Experience, Portfolio } from "../types/Portfolio";
import { Building, Plus, Trash2, MapPin, Calendar } from "lucide-react";

type Props = {
  experience: Portfolio["experience"];
  onChange: (experience: Portfolio["experience"]) => void;
};

const emptyExperience: Experience = {
  company: "",
  role: "",
  startDate: "",
  endDate: "",
  location: "",
  description: "",
};

export function ExperienceForm({ experience, onChange }: Props) {
  const updateAt = (idx: number, patch: Partial<Experience>) => {
    const next = experience.map((x, i) => (i === idx ? { ...x, ...patch } : x));
    onChange(next);
  };

  const add = () => onChange([...experience, { ...emptyExperience }]);
  const remove = (idx: number) => onChange(experience.filter((_, i) => i !== idx));

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
            <Building className="h-5 w-5 text-emerald-400" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">Work Experience</h2>
            <p className="text-sm text-slate-400">Your work history</p>
          </div>
        </div>
        <button type="button" onClick={add} className="btn btn-primary btn-sm">
          <Plus className="h-4 w-4" />
          Add Experience
        </button>
      </div>

      {experience.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-700/50 p-12 text-center">
          <div className="inline-flex p-4 rounded-full bg-slate-800/50 mb-4">
            <Building className="h-8 w-8 text-slate-500" />
          </div>
          <h3 className="text-slate-300 font-medium mb-2">No experience added</h3>
          <p className="text-slate-500 text-sm mb-4">
            Add your work history
          </p>
          <button type="button" onClick={add} className="btn btn-primary">
            <Plus className="h-4 w-4" />
            Add Role
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {experience.map((x, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-slate-700/50 bg-slate-900/30 overflow-hidden"
            >
              <div className="flex items-center justify-between px-4 py-3 bg-slate-800/30 border-b border-slate-700/30">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-400 text-sm font-bold">
                    {idx + 1}
                  </span>
                  <span className="text-white font-medium">
                    {x.role || x.company || "New Position"}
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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Company Name</label>
                    <div className="relative">
                      <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                      <input
                        className="input pl-10"
                        value={x.company}
                        onChange={(e) => updateAt(idx, { company: e.target.value })}
                        placeholder="Tech Solutions Inc."
                      />
                    </div>
                  </div>
                  <div>
                    <label className="label">Job Title</label>
                    <input
                      className="input"
                      value={x.role}
                      onChange={(e) => updateAt(idx, { role: e.target.value })}
                      placeholder="Software Engineer"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="label flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-slate-500" />
                      Start Date
                    </label>
                    <input
                      className="input"
                      value={x.startDate}
                      onChange={(e) => updateAt(idx, { startDate: e.target.value })}
                      placeholder="Mar 2022"
                    />
                  </div>
                  <div>
                    <label className="label flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-slate-500" />
                      End Date
                    </label>
                    <input
                      className="input"
                      value={x.endDate}
                      onChange={(e) => updateAt(idx, { endDate: e.target.value })}
                      placeholder="Present or Dec 2024"
                    />
                  </div>
                  <div>
                    <label className="label flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-slate-500" />
                      Location
                    </label>
                    <input
                      className="input"
                      value={x.location}
                      onChange={(e) => updateAt(idx, { location: e.target.value })}
                      placeholder="San Francisco, CA"
                    />
                  </div>
                </div>

                <div>
                  <label className="label">Key Responsibilities & Achievements</label>
                  <textarea
                    className="input min-h-[120px]"
                    value={x.description}
                    onChange={(e) => updateAt(idx, { description: e.target.value })}
                    placeholder="• Led development of customer-facing dashboard used by 10K+ users
• Reduced page load time by 40% through code optimization
• Mentored 3 junior developers and conducted code reviews"
                  />
                  <p className="text-xs text-slate-500 mt-2">
                    Tip: Start each point with an action verb (Led, Built, Improved)
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
