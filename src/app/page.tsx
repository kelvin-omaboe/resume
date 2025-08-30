'use client';

import React, { useState, useRef } from 'react';
import ResumeForm from '../components/ResumeForm';
import ResumePreview from '../components/ResumePreview';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const initialResumeState = {
  name: 'Your Name',
  email: 'your.email@example.com',
  phone: '123-456-7890',
  linkedin: 'linkedin.com/in/yourname',
  github: 'github.com/yourname',
  summary: 'A brief summary about yourself.',
  experience: [],
  education: [],
  skills: 'Your skills go here.',
  projects: [],
};

export default function Home() {
  const [resume, setResume] = useState(initialResumeState);

  const resumePreviewRef = useRef(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setResume((prev) => ({ ...prev, [name]: value }));
  };

  const handleExperienceChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, index: number) => {
    const { name, value } = e.target;
    const newExperience = [...resume.experience];
    newExperience[index][name] = value;
    setResume((prev) => ({ ...prev, experience: newExperience }));
  };

  const addExperience = () => {
    setResume((prev) => ({ ...prev, experience: [...prev.experience, { jobTitle: '', company: '', dates: '', responsibilities: '' }] }));
  };

  const removeExperience = (index: number) => {
    const newExperience = [...resume.experience];
    newExperience.splice(index, 1);
    setResume((prev) => ({ ...prev, experience: newExperience }));
  };

  const handleEducationChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, index: number) => {
    const { name, value } = e.target;
    const newEducation = [...resume.education];
    newEducation[index][name] = value;
    setResume((prev) => ({ ...prev, education: newEducation }));
  };

  const addEducation = () => {
    setResume((prev) => ({ ...prev, education: [...prev.education, { degree: '', university: '', dates: '' }] }));
  };

  const removeEducation = (index: number) => {
    const newEducation = [...resume.education];
    newEducation.splice(index, 1);
    setResume((prev) => ({ ...prev, education: newEducation }));
  };

  const handleProjectChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, index: number) => {
    const { name, value } = e.target;
    const newProjects = [...resume.projects];
    newProjects[index][name] = value;
    setResume((prev) => ({ ...prev, projects: newProjects }));
  };

  const addProject = () => {
    setResume((prev) => ({ ...prev, projects: [...prev.projects, { projectName: '', description: '', technologies: '' }] }));
  };

  const removeProject = (index: number) => {
    const newProjects = [...resume.projects];
    newProjects.splice(index, 1);
    setResume((prev) => ({ ...prev, projects: newProjects }));
  };

  const handleDownload = () => {
    if (resumePreviewRef.current) {
      html2canvas(resumePreviewRef.current, { backgroundColor: null }).then((canvas) => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF();
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save('resume.pdf');
      });
    }
  };

  const handleClear = () => {
    setResume(initialResumeState);
  };

  return (
    <main className="min-h-screen p-12">
       <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-white drop-shadow-lg">Tech Resume Generator</h1>
      </div>
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="bg-white/30 backdrop-blur-lg rounded-2xl shadow-2xl p-8">
          <ResumeForm
            resume={resume}
            onChange={handleChange}
            onExperienceChange={handleExperienceChange}
            onAddExperience={addExperience}
            onRemoveExperience={removeExperience}
            onEducationChange={handleEducationChange}
            onAddEducation={addEducation}
            onRemoveEducation={removeEducation}
            onProjectChange={handleProjectChange}
            onAddProject={addProject}
            onRemoveProject={removeProject}
            onClear={handleClear}
          />
        </div>
        <div className="bg-white/30 backdrop-blur-lg rounded-2xl shadow-2xl p-8">
          <div ref={resumePreviewRef} className="bg-white p-8 rounded-lg">
            <ResumePreview {...resume} />
          </div>
          <div className="mt-8 flex gap-4">
            <button
              onClick={handleDownload}
              className="w-full bg-green-500 text-white py-3 px-6 rounded-xl shadow-lg hover:bg-green-600 transition-all duration-300 ease-in-out transform hover:scale-105"
            >
              Download PDF
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
