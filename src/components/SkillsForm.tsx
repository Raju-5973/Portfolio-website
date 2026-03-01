import { useMemo, useState } from "react";
import type { Portfolio } from "../types/Portfolio";
import { Code, Plus, X, Sparkles } from "lucide-react";

type Props = {
  skills: Portfolio["skills"];
  onChange: (skills: Portfolio["skills"]) => void;
};

const suggestedSkills = [
  "JavaScript",
  "TypeScript",
  "React",
  "Node.js",
  "Python",
  "CSS",
  "HTML",
  "Git",
  "AWS",
  "Docker",
  "GraphQL",
  "SQL",
];

export function SkillsForm({ skills, onChange }: Props) {
  const [draft, setDraft] = useState("");

  const normalized = useMemo(
    () => skills.map((s) => s.trim()).filter(Boolean),
    [skills]
  );

  const addSkill = (skillName?: string) => {
    const s = (skillName || draft).trim();
    if (!s || normalized.includes(s)) return;
    onChange([...normalized, s]);
    setDraft("");
  };

  const removeSkill = (idx: number) => {
    onChange(normalized.filter((_, i) => i !== idx));
  };

  const availableSuggestions = suggestedSkills.filter(
    (s) => !normalized.includes(s)
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20">
          <Code className="h-5 w-5 text-purple-400" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">Skills</h2>
          <p className="text-sm text-slate-400">Your technical abilities</p>
        </div>
      </div>

      <div className="flex gap-3">
        <div className="relative flex-1">
          <input
            className="input pr-20"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="e.g., JavaScript, Python, Figma"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addSkill();
              }
            }}
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500">
            Press Enter
          </span>
        </div>
        <button
          type="button"
          onClick={() => addSkill()}
          className="btn btn-primary"
          disabled={!draft.trim()}
        >
          <Plus className="h-4 w-4" />
          Add
        </button>
      </div>

      {availableSuggestions.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <Sparkles className="h-4 w-4" />
            Suggestions
          </div>
          <div className="flex flex-wrap gap-2">
            {availableSuggestions.slice(0, 8).map((skill) => (
              <button
                key={skill}
                type="button"
                onClick={() => addSkill(skill)}
                className="px-3 py-1.5 rounded-full text-xs font-medium
                  bg-slate-800/50 border border-slate-700/50 text-slate-400
                  hover:bg-slate-700/50 hover:border-slate-600 hover:text-slate-300
                  transition-all duration-200"
              >
                + {skill}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-slate-300">
            Your Skills ({normalized.length})
          </span>
          {normalized.length > 0 && (
            <button
              type="button"
              onClick={() => onChange([])}
              className="text-xs text-slate-500 hover:text-red-400 transition-colors"
            >
              Clear all
            </button>
          )}
        </div>

        {normalized.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-700/50 p-8 text-center">
            <Code className="h-8 w-8 text-slate-600 mx-auto mb-3" />
            <p className="text-slate-500 text-sm">
              No skills added yet
            </p>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {normalized.map((s, idx) => (
              <span
                key={`${s}-${idx}`}
                className="group inline-flex items-center gap-2 px-4 py-2 rounded-full
                  bg-gradient-to-r from-blue-500/10 to-purple-500/10
                  border border-blue-500/20 text-blue-300 text-sm font-medium
                  hover:border-blue-400/40 transition-all duration-200"
              >
                {s}
                <button
                  type="button"
                  onClick={() => removeSkill(idx)}
                  className="p-0.5 rounded-full hover:bg-red-500/20 text-slate-400 hover:text-red-400 transition-colors"
                  title="Remove skill"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
