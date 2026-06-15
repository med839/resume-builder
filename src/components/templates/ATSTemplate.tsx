'use client'

import { Resume } from '@/types'
import { formatDate } from '@/lib/utils'

interface TemplateProps {
  resume: Resume
}

export function ATSTemplate({ resume }: TemplateProps) {
  const { personalInfo, summary, workExperience, education, skills, projects } = resume

  return (
    <div className="bg-white text-black font-sans text-xs leading-snug">
      <div className="px-6 py-4">
        <h1 className="text-lg font-bold">{personalInfo.fullName || 'Your Name'}</h1>
        <p className="text-sm mt-0.5">{personalInfo.jobTitle || 'Job Title'}</p>
        <div className="flex flex-wrap text-xs text-gray-600 mt-1 gap-x-2">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
          {personalInfo.linkedin && <span>{personalInfo.linkedin}</span>}
        </div>
      </div>

      <div className="px-6 pb-4 space-y-3">
        {summary && (
          <section>
            <h2 className="text-xs font-bold uppercase border-b border-black pb-0.5 mb-1">
              Summary
            </h2>
            <p>{summary}</p>
          </section>
        )}

        {workExperience.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase border-b border-black pb-0.5 mb-1">
              Experience
            </h2>
            {workExperience.map((exp) => (
              <div key={exp.id} className="mb-2">
                <div className="flex justify-between font-bold">
                  <span>{exp.position}</span>
                  <span>
                    {formatDate(exp.startDate)} – {exp.current ? 'Present' : formatDate(exp.endDate)}
                  </span>
                </div>
                <div className="text-gray-700">{exp.company}</div>
                {exp.description && <div className="mt-0.5">{exp.description}</div>}
              </div>
            ))}
          </section>
        )}

        {education.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase border-b border-black pb-0.5 mb-1">
              Education
            </h2>
            {education.map((edu) => (
              <div key={edu.id} className="mb-1">
                <div className="flex justify-between font-bold">
                  <span>{edu.institution}</span>
                  <span>
                    {formatDate(edu.startDate)} – {formatDate(edu.endDate)}
                  </span>
                </div>
                <div>
                  {edu.degree} in {edu.field}{edu.gpa ? ` — GPA: ${edu.gpa}` : ''}
                </div>
              </div>
            ))}
          </section>
        )}

        {skills.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase border-b border-black pb-0.5 mb-1">
              Skills
            </h2>
            <p>{skills.map((s) => s.name).join(' | ')}</p>
          </section>
        )}

        {projects.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase border-b border-black pb-0.5 mb-1">
              Projects
            </h2>
            {projects.map((project) => (
              <div key={project.id} className="mb-1">
                <div className="flex justify-between font-bold">
                  <span>{project.name}</span>
                  <span>
                    {formatDate(project.startDate)} – {formatDate(project.endDate)}
                  </span>
                </div>
                {project.description && <div>{project.description}</div>}
                {project.technologies.length > 0 && (
                  <div className="text-gray-600">
                    Technologies: {project.technologies.join(', ')}
                  </div>
                )}
              </div>
            ))}
          </section>
        )}
      </div>
    </div>
  )
}
