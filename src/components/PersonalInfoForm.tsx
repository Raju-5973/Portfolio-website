import type { Portfolio } from "../types/Portfolio";
import { User, Mail, Phone, MapPin, Globe, FileText } from "lucide-react";

type Props = {
  personalInfo: Portfolio["personalInfo"];
  onChange: (personalInfo: Portfolio["personalInfo"]) => void;
};

export function PersonalInfoForm({ personalInfo, onChange }: Props) {
  const setField = <K extends keyof Portfolio["personalInfo"]>(
    key: K,
    value: Portfolio["personalInfo"][K]
  ) => {
    onChange({ ...personalInfo, [key]: value });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20">
          <User className="h-5 w-5 text-blue-400" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">Personal Information</h2>
          <p className="text-sm text-slate-400">Basic details about you</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="md:col-span-2">
          <label className="label">Full Name</label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input
              className="input pl-10"
              value={personalInfo.fullName}
              onChange={(e) => setField("fullName", e.target.value)}
              placeholder="Alex Johnson"
            />
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="label">Professional Title</label>
          <input
            className="input"
            value={personalInfo.title}
            onChange={(e) => setField("title", e.target.value)}
            placeholder="Full Stack Developer"
          />
        </div>

        <div>
          <label className="label">Email Address</label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input
              className="input pl-10"
              type="email"
              value={personalInfo.email}
              onChange={(e) => setField("email", e.target.value)}
              placeholder="alex@email.com"
            />
          </div>
        </div>

        <div>
          <label className="label">Phone Number</label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input
              className="input pl-10"
              type="tel"
              value={personalInfo.phone}
              onChange={(e) => setField("phone", e.target.value)}
              placeholder="+1 (555) 000-0000"
            />
          </div>
        </div>

        <div>
          <label className="label">Location</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input
              className="input pl-10"
              value={personalInfo.location}
              onChange={(e) => setField("location", e.target.value)}
              placeholder="New York, USA"
            />
          </div>
        </div>

        <div>
          <label className="label">Website</label>
          <div className="relative">
            <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input
              className="input pl-10"
              type="url"
              value={personalInfo.website}
              onChange={(e) => setField("website", e.target.value)}
              placeholder="https://alexjohnson.dev"
            />
          </div>
        </div>
      </div>

      <div>
        <label className="label flex items-center gap-2">
          <FileText className="h-4 w-4 text-slate-500" />
          Professional Bio
        </label>
        <textarea
          className="input min-h-[140px]"
          value={personalInfo.bio}
          onChange={(e) => setField("bio", e.target.value)}
          placeholder="Passionate developer with 5+ years of experience building web applications. I specialize in React, Node.js, and cloud technologies."
        />
        <p className="text-xs text-slate-500 mt-2">
          Tip: Write 2-3 sentences about your expertise and what makes you unique
        </p>
      </div>
    </div>
  );
}
