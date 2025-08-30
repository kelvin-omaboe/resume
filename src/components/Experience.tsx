import React from 'react';

interface Experience {
  jobTitle: string;
  company: string;
  dates: string;
  responsibilities: string;
}

interface ExperienceProps {
  experience: Experience[];
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, index: number) => void;
  onAdd: () => void;
  onRemove: (index: number) => void;
}

export default function Experience({ experience, onChange, onAdd, onRemove }: ExperienceProps) {
  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Work Experience</h2>
      {experience.map((exp, index) => (
        <div key={index} className="space-y-4 border-b border-gray-200 pb-4 mb-4">
          <div>
            <label htmlFor={`jobTitle-${index}`} className="block text-sm font-medium text-gray-700">Job Title</label>
            <input type="text" name="jobTitle" id={`jobTitle-${index}`} value={exp.jobTitle} onChange={(e) => onChange(e, index)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
          </div>
          <div>
            <label htmlFor={`company-${index}`} className="block text-sm font-medium text-gray-700">Company</label>
            <input type="text" name="company" id={`company-${index}`} value={exp.company} onChange={(e) => onChange(e, index)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
          </div>
          <div>
            <label htmlFor={`dates-${index}`} className="block text-sm font-medium text-gray-700">Dates</label>
            <input type="text" name="dates" id={`dates-${index}`} value={exp.dates} onChange={(e) => onChange(e, index)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
          </div>
          <div>
            <label htmlFor={`responsibilities-${index}`} className="block text-sm font-medium text-gray-700">Responsibilities</label>
            <textarea name="responsibilities" id={`responsibilities-${index}`} value={exp.responsibilities} onChange={(e) => onChange(e, index)} rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"></textarea>
          </div>
          <button type="button" onClick={() => onRemove(index)} className="text-red-500 hover:text-red-700">Remove</button>
        </div>
      ))}
      <button type="button" onClick={onAdd} className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700">Add Experience</button>
    </div>
  );
}
