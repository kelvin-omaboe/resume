import React from 'react';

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

interface ResumePreviewProps {
  name: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: string;
  projects: Project[];
}

export default function ResumePreview({ name, email, phone, linkedin, github, summary, experience, education, skills, projects }: ResumePreviewProps) {
  return (
    <div className="p-8 bg-white shadow-lg rounded-lg">
      <h2 className="text-3xl font-bold mb-2 text-gray-800">{name}</h2>
      <p className="text-sm text-gray-600 mb-4">
        {email} | {phone} | {linkedin} | {github}
      </p>
      <hr className="my-4" />
      <div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">Summary</h3>
        <p className="text-sm text-gray-700">{summary}</p>
      </div>
      <hr className="my-4" />
      <div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">Work Experience</h3>
        {experience.map((exp, index) => (
          <div key={index} className="mb-4">
            <h4 className="text-md font-semibold text-gray-800">{exp.jobTitle}</h4>
            <p className="text-sm text-gray-600">{exp.company} | {exp.dates}</p>
            <p className="text-sm text-gray-700 mt-1">{exp.responsibilities}</p>
          </div>
        ))}
      </div>
      <hr className="my-4" />
      <div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">Education</h3>
        {education.map((edu, index) => (
          <div key={index} className="mb-4">
            <h4 className="text-md font-semibold text-gray-800">{edu.degree}</h4>
            <p className="text-sm text-gray-600">{edu.university} | {edu.dates}</p>
          </div>
        ))}
      </div>
      <hr className="my-4" />
      <div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">Skills</h3>
        <p className="text-sm text-gray-700">{skills}</p>
      </div>
      <hr className="my-4" />
      <div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">Projects</h3>
        {projects.map((project, index) => (
          <div key={index} className="mb-4">
            <h4 className="text-md font-semibold text-gray-800">{project.projectName}</h4>
            <p className="text-sm text-gray-700 mt-1">{project.description}</p>
            <p className="text-sm text-gray-600">Technologies: {project.technologies}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
