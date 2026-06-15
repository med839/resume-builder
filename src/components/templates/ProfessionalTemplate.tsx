'use client'

import { Resume } from '@/types'
import { formatDate } from '@/lib/utils'

interface TemplateProps {
  resume: Resume
}

export function ProfessionalTemplate({ resume }: TemplateProps) {
  const { personalInfo, summary, workExperience, education, skills, projects } = resume

  return (
    <div className="bg-white text-gray-900 font-sans">
      <div className="px-8 py-6 border-l-4 border-blue-800">
        <h1 className="text-3xl font-bold text-gray-800">{personalInfo.fullName || 'Your Name'}</h1>
        <p className="text-base text-blue-800 mt-1">{personalInfo.jobTitle || 'Job Title'}</p>
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-sm text-gray-500">
          {personalInfo.email && <span>Email: {personalInfo.email}</span>}
          {personalInfo.phone && <span>Phone: {personalInfo.phone}</span>}
          {personalInfo.location && <span>Location: {personalInfo.location}</span>}
        </div>
      </div>

      <div className="px-8 py-6 space-y-5">
        {summary && (
          <section>
            <h2 className="text-sm font-bold uppercase tracking-wider text-blue-800 border-b border-gray-200 pb-1 mb-2">
              Summary
            </h2>
            <p className="text-sm leading-relaxed text-gray-700">{summary}</p>
          </section>
        )}

        {workExperience.length > 0 && (
          <section>
            <h2 className="text-sm font-bold uppercase tracking-wider text-blue-800 border-b border-gray-200 pb-1 mb-2">
              Professional Experience
            </h2>
            <div className="space-y-4">
              {workExperience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline">
                    <div>
                      <h3 className="font-semibold text-gray-800">{exp.position}</h3>
                      <p className="text-sm text-blue-700">{exp.company}</p>
                    </div>
                    <p className="text-sm text-gray-500">
                      {formatDate(exp.startDate)} – {exp.current ? 'Present' : formatDate(exp.endDate)}
                    </p>
                  </div>
                  {exp.description && (
                    <p className="text-sm text-gray-600 mt-1 ml-0">{exp.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {education.length > 0 && (
          <section>
            <h2 className="text-sm font-bold uppercase tracking-wider text-blue-800 border-b border-gray-200 pb-1 mb-2">
              Education
            </h2>
            {education.map((edu) => (
              <div key={edu.id} className="mb-2">
                <div className="flex justify-between">
                  <h3 className="font-semibold text-gray-800">{edu.institution}</h3>
                  <p className="text-sm text-gray-500">
                    {formatDate(edu.startDate)} – {formatDate(edu.endDate)}
                  </p>
                </div>
                <p className="text-sm text-gray-600">
                  {edu.degree} in {edu.field}{edu.gpa ? ` — GPA: ${edu.gpa}` : ''}
                </p>
              </div>
            ))}
          </section>
        )}

        <div className="grid grid-cols-2 gap-6">
          {skills.length > 0 && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-wider text-blue-800 border-b border-gray-200 pb-1 mb-2">
                Skills
              </h2>
              <div className="space-y-1">
                {skills.map((skill) => (
                  <div key={skill.id} className="flex justify-between text-sm">
                    <span className="text-gray-700">{skill.name}</span>
                    <span className="text-gray-400 capitalize">{skill.level}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {projects.length > 0 && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-wider text-blue-800 border-b border-gray-200 pb-1 mb-2">
                Projects
              </h2>
              <div className="space-y-2">
                {projects.map((project) => (
                  <div key={project.id}>
                    <h3 className="text-sm font-semibold text-gray-800">{project.name}</h3>
                    {project.description && (
                      <p className="text-xs text-gray-600">{project.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  )
}
