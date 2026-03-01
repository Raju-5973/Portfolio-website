import type { Portfolio } from "../types/Portfolio";
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  Briefcase,
  Code,
  Building,
  GraduationCap,
  ExternalLink,
} from "lucide-react";

export function PortfolioPreview({ portfolio }: { portfolio: Portfolio }) {
  const { personalInfo, skills, projects, experience, education } = portfolio;

  const hasContent =
    personalInfo.fullName ||
    personalInfo.title ||
    skills.length > 0 ||
    projects.length > 0 ||
    experience.length > 0 ||
    education.length > 0;

  if (!hasContent) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <div className="p-6 rounded-full bg-slate-800/50 mb-6">
          <Briefcase className="h-12 w-12 text-slate-500" />
        </div>
        <h3 className="text-xl font-semibold text-white mb-2">
          Your Portfolio Preview
        </h3>
        <p className="text-slate-400 max-w-sm">
          Start by adding your personal information. Your portfolio will appear here as you fill in each section.
        </p>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 text-gray-100 animate-fade-in">
      {/* Header Section */}
      <div className="border-b border-slate-700/50 pb-6 mb-6">
        <div className="flex items-start gap-4">
          <div className="flex-1">
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              {personalInfo.fullName || "Your Name"}
            </h1>
            <p className="text-lg text-blue-400 font-medium mt-1">
              {personalInfo.title || "Your Title"}
            </p>
          </div>
        </div>

        {/* Contact Info */}
        <div className="mt-4 flex flex-wrap gap-4 text-sm">
          {personalInfo.email && (
            <div className="flex items-center gap-2 text-slate-400">
              <Mail className="h-4 w-4 text-slate-500" />
              <span>{personalInfo.email}</span>
            </div>
          )}
          {personalInfo.phone && (
            <div className="flex items-center gap-2 text-slate-400">
              <Phone className="h-4 w-4 text-slate-500" />
              <span>{personalInfo.phone}</span>
            </div>
          )}
          {personalInfo.location && (
            <div className="flex items-center gap-2 text-slate-400">
              <MapPin className="h-4 w-4 text-slate-500" />
              <span>{personalInfo.location}</span>
            </div>
          )}
          {personalInfo.website && (
            <div className="flex items-center gap-2 text-slate-400">
              <Globe className="h-4 w-4 text-slate-500" />
              <span>{personalInfo.website}</span>
            </div>
          )}
        </div>

        {/* Bio */}
        {personalInfo.bio && (
          <div className="mt-4 p-4 rounded-lg bg-slate-800/30 border-l-2 border-blue-500/50">
            <p className="text-slate-300 text-sm leading-relaxed italic">
              {personalInfo.bio}
            </p>
          </div>
        )}
      </div>

      <div className="space-y-8">
        {/* Skills Section */}
        {skills.length > 0 && (
          <section>
            <div className="flex items-center gap-2 mb-4">
              <Code className="h-4 w-4 text-purple-400" />
              <h2 className="text-xs font-bold uppercase tracking-wider text-purple-400">
                Skills
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.map((s, idx) => (
                <span
                  key={`${s}-${idx}`}
                  className="px-3 py-1.5 rounded-full text-xs font-medium
                    bg-gradient-to-r from-purple-500/10 to-blue-500/10
                    border border-purple-500/20 text-purple-300"
                >
                  {s}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Projects Section */}
        {projects.length > 0 && (
          <section>
            <div className="flex items-center gap-2 mb-4">
              <Briefcase className="h-4 w-4 text-cyan-400" />
              <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                Projects
              </h2>
            </div>
            <div className="grid gap-3">
              {projects.map((p, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-700/50 p-4 bg-slate-800/20 hover:bg-slate-800/40 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-semibold text-white">
                      {p.name || "Untitled Project"}
                    </h3>
                    {p.link && (
                      <ExternalLink className="h-4 w-4 text-slate-500 flex-shrink-0" />
                    )}
                  </div>
                  {p.description && (
                    <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                      {p.description}
                    </p>
                  )}
                  {p.technologies && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {p.technologies.split(",").map((tech, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded text-xs bg-slate-700/50 text-slate-400"
                        >
                          {tech.trim()}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Experience Section */}
        {experience.length > 0 && (
          <section>
            <div className="flex items-center gap-2 mb-4">
              <Building className="h-4 w-4 text-emerald-400" />
              <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                Experience
              </h2>
            </div>
            <div className="space-y-3">
              {experience.map((x, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-700/50 p-4 bg-slate-800/20"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-semibold text-white">
                        {x.role || "Role"}
                        {x.company && (
                          <span className="text-slate-400 font-normal">
                            {" "}
                            — {x.company}
                          </span>
                        )}
                      </h3>
                      <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
                        {(x.startDate || x.endDate) && (
                          <span>
                            {x.startDate}
                            {x.endDate && ` - ${x.endDate}`}
                          </span>
                        )}
                        {x.location && (
                          <>
                            <span className="text-slate-600">•</span>
                            <span>{x.location}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  {x.description && (
                    <p className="text-sm text-slate-400 mt-3 whitespace-pre-line leading-relaxed">
                      {x.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education Section */}
        {education.length > 0 && (
          <section>
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="h-4 w-4 text-amber-400" />
              <h2 className="text-xs font-bold uppercase tracking-wider text-amber-400">
                Education
              </h2>
            </div>
            <div className="space-y-3">
              {education.map((x, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-700/50 p-4 bg-slate-800/20"
                >
                  <h3 className="font-semibold text-white">
                    {x.institution || "Institution"}
                  </h3>
                  <p className="text-sm text-slate-400 mt-1">
                    {[x.degree, x.field].filter(Boolean).join(" in ")}
                  </p>
                  {(x.startDate || x.endDate) && (
                    <p className="text-xs text-slate-500 mt-1">
                      {x.startDate}
                      {x.endDate && ` - ${x.endDate}`}
                    </p>
                  )}
                  {x.description && (
                    <p className="text-sm text-slate-400 mt-3 whitespace-pre-line leading-relaxed">
                      {x.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
