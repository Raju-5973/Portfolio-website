import { useMemo, useState } from "react";
import type { Portfolio } from "./types/Portfolio";

import { PersonalInfoForm } from "./components/PersonalInfoForm";
import { ProjectsForm } from "./components/ProjectsForm";
import { SkillsForm } from "./components/SkillsForm";
import { ExperienceForm } from "./components/ExperienceForm";
import { EducationForm } from "./components/EducationForm";
import { PortfolioPreview } from "./components/PortfolioPreview";

import { downloadHTML, downloadPDF } from "./utils/exportUtils";

import {
  FileText,
  FileDown,
  User,
  Code,
  Briefcase,
  Building,
  GraduationCap,
  Eye,
  Sparkles,
  ChevronRight,
  Save,
  Zap,
  Download,
  Palette,
  CheckCircle2,
} from "lucide-react";

type TabId = "personal" | "projects" | "skills" | "experience" | "education";

const initialPortfolio: Portfolio = {
  personalInfo: {
    fullName: "",
    title: "",
    email: "",
    phone: "",
    location: "",
    website: "",
    bio: "",
  },
  projects: [],
  skills: [],
  experience: [],
  education: [],
};

const LOCAL_STORAGE_KEY = "portfolio-builder-data";

function loadFromStorage(): Portfolio {
  try {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.error("Failed to load from localStorage:", e);
  }
  return initialPortfolio;
}

function saveToStorage(portfolio: Portfolio) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(portfolio));
  } catch (e) {
    console.error("Failed to save to localStorage:", e);
  }
}

export default function App() {
  const [portfolio, setPortfolio] = useState<Portfolio>(loadFromStorage);
  const [activeTab, setActiveTab] = useState<TabId>("personal");
  const [isDownloading, setIsDownloading] = useState(false);
  const [showPreviewMobile, setShowPreviewMobile] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  const updatePortfolio = (newPortfolio: Portfolio) => {
    setPortfolio(newPortfolio);
    saveToStorage(newPortfolio);
    setLastSaved(new Date());
  };

  const updatePersonalInfo = (personalInfo: Portfolio["personalInfo"]) =>
    updatePortfolio({ ...portfolio, personalInfo });

  const updateProjects = (projects: Portfolio["projects"]) =>
    updatePortfolio({ ...portfolio, projects });

  const updateSkills = (skills: Portfolio["skills"]) =>
    updatePortfolio({ ...portfolio, skills });

  const updateExperience = (experience: Portfolio["experience"]) =>
    updatePortfolio({ ...portfolio, experience });

  const updateEducation = (education: Portfolio["education"]) =>
    updatePortfolio({ ...portfolio, education });

  const tabs = useMemo(
    () =>
      [
        { id: "personal", label: "Personal", icon: User, color: "blue" },
        { id: "skills", label: "Skills", icon: Code, color: "purple" },
        { id: "projects", label: "Projects", icon: Briefcase, color: "cyan" },
        { id: "experience", label: "Experience", icon: Building, color: "emerald" },
        { id: "education", label: "Education", icon: GraduationCap, color: "amber" },
      ] as const,
    []
  );

  const currentTabIndex = tabs.findIndex((t) => t.id === activeTab);
  const progress = ((currentTabIndex + 1) / tabs.length) * 100;

  const handleDownloadHTML = () => downloadHTML(portfolio);

  const handleDownloadPDF = async () => {
    try {
      setIsDownloading(true);
      await downloadPDF(portfolio);
    } catch (err) {
      console.error("PDF download failed:", err);
      alert(String(err));
    } finally {
      setIsDownloading(false);
    }
  };

  const handleReset = () => {
    if (confirm("Are you sure you want to reset all data? This cannot be undone.")) {
      setPortfolio(initialPortfolio);
      saveToStorage(initialPortfolio);
    }
  };

  const completionStats = useMemo(() => {
    let filled = 0;
    let total = 5;

    if (portfolio.personalInfo.fullName && portfolio.personalInfo.title) filled++;
    if (portfolio.skills.length > 0) filled++;
    if (portfolio.projects.length > 0) filled++;
    if (portfolio.experience.length > 0) filled++;
    if (portfolio.education.length > 0) filled++;

    return { filled, total, percentage: Math.round((filled / total) * 100) };
  }, [portfolio]);

  return (
    <div className="min-h-screen bg-[#030712] bg-[radial-gradient(ellipse_at_top,_rgba(59,130,246,0.12),_transparent_50%),radial-gradient(ellipse_at_bottom_right,_rgba(139,92,246,0.12),_transparent_50%)]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-white/5 bg-[#030712]/80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg shadow-blue-500/20">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                  Portfolio Builder
                </h1>
                <p className="text-xs sm:text-sm text-slate-400">
                  Create • Customize • Export
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {lastSaved && (
                <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500">
                  <Save className="h-3.5 w-3.5" />
                  Auto-saved
                </div>
              )}

              <button
                onClick={() => setShowPreviewMobile(!showPreviewMobile)}
                className="btn lg:hidden"
                type="button"
              >
                <Eye className="h-4 w-4" />
                Preview
              </button>

              <button
                onClick={handleDownloadHTML}
                className="btn"
                title="Download HTML"
                type="button"
              >
                <FileText className="h-4 w-4" />
                <span className="hidden sm:inline">HTML</span>
              </button>

              <button
                onClick={handleDownloadPDF}
                className="btn btn-primary"
                title="Download PDF"
                type="button"
                disabled={isDownloading}
              >
                <FileDown className="h-4 w-4" />
                {isDownloading ? "..." : <span className="hidden sm:inline">PDF</span>}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section - About the Website */}
      <section className="border-b border-white/5 bg-gradient-to-b from-slate-900/50 to-transparent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 sm:py-12">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">
              Build Your Professional Portfolio in Minutes
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mb-6 leading-relaxed">
              Create a stunning, modern portfolio website without writing any code. 
              Simply fill in your details, preview in real-time, and export as a 
              ready-to-use HTML file or print-friendly PDF.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <div className="flex items-center gap-2 text-slate-300">
                <CheckCircle2 className="h-5 w-5 text-green-400" />
                <span>No coding required</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Zap className="h-5 w-5 text-yellow-400" />
                <span>Instant preview</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Download className="h-5 w-5 text-blue-400" />
                <span>Export to HTML & PDF</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Palette className="h-5 w-5 text-purple-400" />
                <span>Professional design</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Preview Modal */}
      {showPreviewMobile && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowPreviewMobile(false)}
          />
          <div className="absolute inset-4 top-16 bg-slate-900 rounded-2xl border border-slate-700/50 overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-700/50">
              <span className="font-semibold text-white">Preview</span>
              <button
                onClick={() => setShowPreviewMobile(false)}
                className="btn btn-sm"
              >
                Close
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <PortfolioPreview portfolio={portfolio} />
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Editor */}
          <section className="space-y-6">
            {/* Progress Card */}
            <div className="panel p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-slate-300">
                  Progress
                </span>
                <span className="text-sm font-bold text-blue-400">
                  {completionStats.percentage}%
                </span>
              </div>
              <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500"
                  style={{ width: `${completionStats.percentage}%` }}
                />
              </div>
              <p className="text-xs text-slate-500 mt-2">
                {completionStats.filled} of {completionStats.total} sections complete
              </p>
            </div>

            {/* Editor Panel */}
            <div className="panel">
              {/* Tab Navigation */}
              <div className="p-4 border-b border-white/5">
                <div className="flex flex-wrap gap-2">
                  {tabs.map((tab, idx) => {
                    const Icon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`
                          group relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium
                          transition-all duration-200
                          ${
                            active
                              ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/20"
                              : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                          }
                        `}
                      >
                        <Icon className="h-4 w-4" />
                        <span className="hidden sm:inline">{tab.label}</span>
                        {!active && idx > currentTabIndex && (
                          <ChevronRight className="h-3 w-3 text-slate-600 hidden sm:block" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Progress Line */}
                <div className="mt-4 h-1 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {/* Form Content */}
              <div className="p-5">
                {activeTab === "personal" && (
                  <PersonalInfoForm
                    personalInfo={portfolio.personalInfo}
                    onChange={updatePersonalInfo}
                  />
                )}

                {activeTab === "skills" && (
                  <SkillsForm skills={portfolio.skills} onChange={updateSkills} />
                )}

                {activeTab === "projects" && (
                  <ProjectsForm
                    projects={portfolio.projects}
                    onChange={updateProjects}
                  />
                )}

                {activeTab === "experience" && (
                  <ExperienceForm
                    experience={portfolio.experience}
                    onChange={updateExperience}
                  />
                )}

                {activeTab === "education" && (
                  <EducationForm
                    education={portfolio.education}
                    onChange={updateEducation}
                  />
                )}
              </div>

              {/* Footer Actions */}
              <div className="px-5 py-4 border-t border-white/5 flex items-center justify-between">
                <button
                  onClick={handleReset}
                  className="text-xs text-slate-500 hover:text-red-400 transition-colors"
                >
                  Reset all data
                </button>

                <div className="flex gap-2">
                  {currentTabIndex > 0 && (
                    <button
                      onClick={() => setActiveTab(tabs[currentTabIndex - 1].id)}
                      className="btn btn-sm"
                    >
                      Previous
                    </button>
                  )}
                  {currentTabIndex < tabs.length - 1 && (
                    <button
                      onClick={() => setActiveTab(tabs[currentTabIndex + 1].id)}
                      className="btn btn-primary btn-sm"
                    >
                      Next
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Right: Preview */}
          <section className="hidden lg:block">
            <div className="panel overflow-hidden sticky top-24">
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/5 bg-slate-900/50">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <div className="text-sm font-semibold text-white">
                    Live Preview
                  </div>
                </div>
                <div className="text-xs text-slate-500">
                  Updates as you type
                </div>
              </div>

              <div className="h-[calc(100vh-220px)] overflow-y-auto">
                <PortfolioPreview portfolio={portfolio} />
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-white/5 py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-purple-400" />
              <span>Portfolio Builder</span>
            </div>
            <div>
              Export as HTML or PDF
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
