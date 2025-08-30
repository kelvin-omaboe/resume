import React from 'react';

interface Education {
  degree: string;
  university: string;
  dates: string;
}

interface EducationProps {
  education: Education[];
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, index: number) => void;
  onAdd: () => void;
  onRemove: (index: number) => void;
}

export default function Education({ education, onChange, onAdd, onRemove }: EducationProps) {
  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Education</h2>
      {education.map((edu, index) => (
        <div key={index} className="space-y-4 border-b border-gray-200 pb-4 mb-4">
          <div>
            <label htmlFor={`degree-${index}`} className="block text-sm font-medium text-gray-700">Degree</label>
            <input type="text" name="degree" id={`degree-${index}`} value={edu.degree} onChange={(e) => onChange(e, index)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
          </div>
          <div>
            <label htmlFor={`university-${index}`} className="block text-sm font-medium text-gray-700">University</label>
            <input type="text" name="university" id={`university-${index}`} value={edu.university} onChange={(e) => onChange(e, index)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
          </div>
          <div>
            <label htmlFor={`dates-${index}`} className="block text-sm font-medium text-gray-700">Dates</label>
            <input type="text" name="dates" id={`dates-${index}`} value={edu.dates} onChange={(e) => onChange(e, index)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
          </div>
          <button type="button" onClick={() => onRemove(index)} className="text-red-500 hover:text-red-700">Remove</button>
        </div>
      ))}
      <button type="button" onClick={onAdd} className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700">Add Education</button>
    </div>
  );
}
