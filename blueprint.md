# Tech Resume Generator

## Overview

This project is a web-based tech resume generator built with Next.js. It allows users to input their personal information, work experience, education, skills, and projects into a user-friendly form and see a live preview of their resume. The application can then generate a downloadable PDF of the resume.

## Features

*   **Live Preview:** The resume preview updates in real-time as the user fills out the form.
*   **PDF Generation:** Users can download their resume as a PDF file.
*   **Dynamic Sections:** Users can add and remove entries for work experience, education, and projects.
*   **Clear Form:** A "Clear Form" button allows users to easily reset all form fields to their initial state.
*   **Modern UI:** The application features a visually appealing and modern user interface with a gradient background and frosted glass effects.

## How to Use

1.  **Fill out the form:** Enter your personal information, summary, skills, work experience, education, and projects in the respective fields.
2.  **Add or remove sections:** Use the "Add" and "Remove" buttons to dynamically add or remove entries for your work experience, education, and projects.
3.  **Preview your resume:** The live preview on the right side of the screen will update automatically as you type.
4.  **Download your resume:** Once you are satisfied with your resume, click the "Download PDF" button to save it as a PDF file.
5.  **Start over:** If you want to start from scratch, click the "Clear Form" button to reset the form to its initial state.

## Project Structure

*   `/src/app/page.tsx`: The main application page, which contains the resume form and preview.
*   `/src/components/ResumeForm.tsx`: The form component for editing the resume content.
*   `/src/components/ResumePreview.tsx`: The component that displays the live preview of the resume.
*   `/src/components/Experience.tsx`: A sub-component of the form for managing work experience.
*   `/src/components/Education.tsx`: A sub-component of the form for managing education.
*   `/src/components/Projects.tsx`: A sub-component of the form for managing projects.

## Design and Styling

*   **Framework:** Tailwind CSS
*   **Background:** A gradient background from purple to pink to red.
*   **Layout:** A two-column layout with the resume form and preview sections having a frosted glass effect (translucent white with a backdrop blur).
*   **Font:** A clean and modern sans-serif font is used for readability.
*   **Color Scheme:** A vibrant color scheme that is both professional and visually appealing.
*   **Typography:** Clear and legible fonts are used to ensure that the resume is easy to read.
