export type PersonalInfo = {
  fullName: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  bio: string;
};

export type Project = {
  name: string;
  description: string;
  technologies: string;
  link: string;
};

export type Experience = {
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  location: string;
  description: string;
};

export type Education = {
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  description: string;
};

export type Portfolio = {
  personalInfo: PersonalInfo;
  projects: Project[];
  skills: string[];
  experience: Experience[];
  education: Education[];
};
