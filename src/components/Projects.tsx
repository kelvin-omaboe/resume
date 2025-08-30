import React from 'react';

interface Project {
  projectName: string;
  description: string;
  technologies: string;
}

interface ProjectsProps {
  projects: Project[];
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, index: number) => void;
  onAdd: () => void;
  onRemove: (index: number) => void;
}

export default function Projects({ projects, onChange, onAdd, onRemove }: ProjectsProps) {
  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Projects</h2>
      {projects.map((project, index) => (
        <div key={index} className="space-y-4 border-b border-gray-200 pb-4 mb-4">
          <div>
            <label htmlFor={`projectName-${index}`} className="block text-sm font-medium text-gray-700">Project Name</label>
            <input type="text" name="projectName" id={`projectName-${index}`} value={project.projectName} onChange={(e) => onChange(e, index)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
          </div>
          <div>
            <label htmlFor={`description-${index}`} className="block text-sm font-medium text-gray-700">Description</label>
            <textarea name="description" id={`description-${index}`} value={project.description} onChange={(e) => onChange(e, index)} rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"></textarea>
          </div>
          <div>
            <label htmlFor={`technologies-${index}`} className="block text-sm font-medium text-gray-700">Technologies Used</label>
            <input type="text" name="technologies" id={`technologies-${index}`} value={project.technologies} onChange={(e) => onChange(e, index)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
          </div>
          <button type="button" onClick={() => onRemove(index)} className="text-red-500 hover:text-red-700">Remove</button>
        </div>
      ))}
      <button type="button" onClick={onAdd} className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700">Add Project</button>
    </div>
  );
}
