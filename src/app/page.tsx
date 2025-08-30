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

const exampleResume = {
  name: 'Jane Doe',
  email: 'jane.doe@example.com',
  phone: '098-765-4321',
  linkedin: 'linkedin.com/in/janedoe',
  github: 'github.com/janedoe',
  summary: 'A passionate and creative full-stack developer with a knack for building beautiful and functional web applications. Experienced in both front-end and back-end development, with a strong focus on user experience and code quality.',
  experience: [
    {
      jobTitle: 'Full-Stack Developer',
      company: 'Tech Solutions Inc.',
      dates: 'Jan 2022 - Present',
      responsibilities: 'Developing and maintaining web applications using React, Node.js, and a variety of other technologies. Collaborating with cross-functional teams to deliver high-quality products.',
    },
  ],
  education: [
    {
      degree: 'B.S. in Computer Science',
      university: 'University of Technology',
      dates: '2018 - 2022',
    },
  ],
  skills: 'React, Node.js, Express, MongoDB, JavaScript, TypeScript, HTML, CSS, Git',
  projects: [
    {
      projectName: 'E-commerce Platform',
      description: 'A full-featured e-commerce platform with a custom CMS and payment gateway integration.',
      technologies: 'React, Redux, Node.js, Express, MongoDB',
    },
  ],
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
    newExperience[index][name as keyof typeof newExperience[0]] = value;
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
    newEducation[index][name as keyof typeof newEducation[0]] = value;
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
    newProjects[index][name as keyof typeof newProjects[0]] = value;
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

  const handlePrint = () => {
    window.print();
  };

  const handleLoadExample = () => {
    setResume(exampleResume);
  };

  const handleClear = () => {
    setResume(initialResumeState);
  };

  return (
    <main className="min-h-screen p-4 sm:p-8 md:p-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white drop-shadow-lg">Tech Resume Generator</h1>
        <p className="text-md sm:text-lg text-white/80 mt-2">Create and customize your professional tech resume with ease.</p>
      </div>
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        <div className="bg-white/30 backdrop-blur-lg rounded-2xl shadow-2xl p-6 sm:p-8">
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
        <div className="bg-white/30 backdrop-blur-lg rounded-2xl shadow-2xl p-6 sm:p-8">
          <div ref={resumePreviewRef} className="bg-white p-8 rounded-lg">
            <ResumePreview {...resume} />
          </div>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleDownload}
              className="w-full bg-green-500 text-white py-3 px-6 rounded-xl shadow-lg hover:bg-green-600 transition-all duration-300 ease-in-out transform hover:scale-105"
            >
              Download PDF
            </button>
            <button
              onClick={handlePrint}
              className="w-full bg-blue-500 text-white py-3 px-6 rounded-xl shadow-lg hover:bg-blue-600 transition-all duration-300 ease-in-out transform hover:scale-105"
            >
              Print Resume
            </button>
            <button
              onClick={handleLoadExample}
              className="w-full bg-purple-500 text-white py-3 px-6 rounded-xl shadow-lg hover:bg-purple-600 transition-all duration-300 ease-in-out transform hover:scale-105"
            >
              Load Example
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
