import React from 'react';
import Experience from './Experience';
import Education from './Education';
import Projects from './Projects';

interface Experience {
  jobTitle: string;
  company: string;
  dates: string;
  responsibilities: string;
}

interface Education {
  degree: string;
  university: string;
  dates: string;
}

interface Project {
  projectName: string;
  description: string;
  technologies: string;
}

interface Resume {
  name: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  summary: string;
  skills: string;
  experience: Experience[];
  education: Education[];
  projects: Project[];
}

interface ResumeFormProps {
  resume: Resume;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onExperienceChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, index: number) => void;
  onAddExperience: () => void;
  onRemoveExperience: (index: number) => void;
  onEducationChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, index: number) => void;
  onAddEducation: () => void;
  onRemoveEducation: (index: number) => void;
  onProjectChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, index: number) => void;
  onAddProject: () => void;
  onRemoveProject: (index: number) => void;
  onClear: () => void;
}

export default function ResumeForm({ resume, onChange, onExperienceChange, onAddExperience, onRemoveExperience, onEducationChange, onAddEducation, onRemoveEducation, onProjectChange, onAddProject, onRemoveProject, onClear }: ResumeFormProps) {
  return (
    <form className="space-y-6">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
        <input type="text" name="name" id="name" value={resume.name} onChange={onChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
        <input type="email" name="email" id="email" value={resume.email} onChange={onChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
      </div>
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone</label>
        <input type="tel" name="phone" id="phone" value={resume.phone} onChange={onChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
      </div>
      <div>
        <label htmlFor="linkedin" className="block text-sm font-medium text-gray-700">LinkedIn</label>
        <input type="url" name="linkedin" id="linkedin" value={resume.linkedin} onChange={onChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
      </div>
      <div>
        <label htmlFor="github" className="block text-sm font-medium text-gray-700">GitHub</label>
        <input type="url" name="github" id="github" value={resume.github} onChange={onChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
      </div>
      <div>
        <label htmlFor="summary" className="block text-sm font-medium text-gray-700">Summary</label>
        <textarea name="summary" id="summary" value={resume.summary} rows={4} onChange={onChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"></textarea>
      </div>
      <Experience experience={resume.experience} onChange={onExperienceChange} onAdd={onAddExperience} onRemove={onRemoveExperience} />
      <Education education={resume.education} onChange={onEducationChange} onAdd={onAddEducation} onRemove={onRemoveEducation} />
      <div>
        <label htmlFor="skills" className="block text-sm font-medium text-gray-700">Skills</label>
        <input type="text" name="skills" id="skills" value={resume.skills} onChange={onChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" placeholder="e.g., React, Node.js, Python" />
      </div>
      <Projects projects={resume.projects} onChange={onProjectChange} onAdd={onAddProject} onRemove={onRemoveProject} />
      <div className="flex justify-end">
        <button
          type="button"
          onClick={onClear}
          className="bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700"
        >
          Clear Form
        </button>
      </div>
    </form>
  );
}
