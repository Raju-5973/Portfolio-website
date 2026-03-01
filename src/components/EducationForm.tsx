import type { Education, Portfolio } from "../types/Portfolio";
import { GraduationCap, Plus, Trash2, Calendar, BookOpen } from "lucide-react";

type Props = {
  education: Portfolio["education"];
  onChange: (education: Portfolio["education"]) => void;
};

const emptyEducation: Education = {
  institution: "",
  degree: "",
  field: "",
  startDate: "",
  endDate: "",
  description: "",
};

export function EducationForm({ education, onChange }: Props) {
  const updateAt = (idx: number, patch: Partial<Education>) => {
    const next = education.map((x, i) => (i === idx ? { ...x, ...patch } : x));
    onChange(next);
  };

  const add = () => onChange([...education, { ...emptyEducation }]);
  const remove = (idx: number) => onChange(education.filter((_, i) => i !== idx));

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20">
            <GraduationCap className="h-5 w-5 text-amber-400" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">Education</h2>
            <p className="text-sm text-slate-400">Academic qualifications</p>
          </div>
        </div>
        <button type="button" onClick={add} className="btn btn-primary btn-sm">
          <Plus className="h-4 w-4" />
          Add Education
        </button>
      </div>

      {education.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-700/50 p-12 text-center">
          <div className="inline-flex p-4 rounded-full bg-slate-800/50 mb-4">
            <GraduationCap className="h-8 w-8 text-slate-500" />
          </div>
          <h3 className="text-slate-300 font-medium mb-2">No education added</h3>
          <p className="text-slate-500 text-sm mb-4">
            Add your academic background
          </p>
          <button type="button" onClick={add} className="btn btn-primary">
            <Plus className="h-4 w-4" />
            Add Education
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {education.map((x, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-slate-700/50 bg-slate-900/30 overflow-hidden"
            >
              <div className="flex items-center justify-between px-4 py-3 bg-slate-800/30 border-b border-slate-700/30">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-amber-500/10 text-amber-400 text-sm font-bold">
                    {idx + 1}
                  </span>
                  <span className="text-white font-medium">
                    {x.institution || x.degree || "New Education"}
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
                  <label className="label">Institution Name</label>
                  <div className="relative">
                    <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                    <input
                      className="input pl-10"
                      value={x.institution}
                      onChange={(e) => updateAt(idx, { institution: e.target.value })}
                      placeholder="University of California, Berkeley"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Degree</label>
                    <input
                      className="input"
                      value={x.degree}
                      onChange={(e) => updateAt(idx, { degree: e.target.value })}
                      placeholder="Bachelor of Science (B.S.)"
                    />
                  </div>
                  <div>
                    <label className="label flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-slate-500" />
                      Field of Study
                    </label>
                    <input
                      className="input"
                      value={x.field}
                      onChange={(e) => updateAt(idx, { field: e.target.value })}
                      placeholder="Computer Science"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-slate-500" />
                      Start Year
                    </label>
                    <input
                      className="input"
                      value={x.startDate}
                      onChange={(e) => updateAt(idx, { startDate: e.target.value })}
                      placeholder="2018"
                    />
                  </div>
                  <div>
                    <label className="label flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-slate-500" />
                      End Year
                    </label>
                    <input
                      className="input"
                      value={x.endDate}
                      onChange={(e) => updateAt(idx, { endDate: e.target.value })}
                      placeholder="2022"
                    />
                  </div>
                </div>

                <div>
                  <label className="label">Highlights (Optional)</label>
                  <textarea
                    className="input min-h-[100px]"
                    value={x.description}
                    onChange={(e) => updateAt(idx, { description: e.target.value })}
                    placeholder="GPA: 3.8/4.0, Dean's List, Relevant coursework: Data Structures, Algorithms, Machine Learning"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
