'use client'

import { Resume } from '@/types'
import { formatDate } from '@/lib/utils'

interface TemplateProps {
  resume: Resume
}

export function MinimalTemplate({ resume }: TemplateProps) {
  const { personalInfo, summary, workExperience, education, skills, projects } = resume

  return (
    <div className="bg-white text-gray-900 font-sans">
      <div className="px-8 py-8 text-center border-b border-gray-200">
        <h1 className="text-2xl font-light tracking-wide">{personalInfo.fullName || 'Your Name'}</h1>
        <p className="text-sm text-gray-500 mt-1">{personalInfo.jobTitle || 'Job Title'}</p>
        <div className="flex justify-center gap-3 mt-3 text-xs text-gray-400">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
        </div>
      </div>

      <div className="px-8 py-6 space-y-6">
        {summary && (
          <section>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">
              About
            </h2>
            <p className="text-sm leading-relaxed text-gray-600">{summary}</p>
          </section>
        )}

        {workExperience.length > 0 && (
          <section>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">
              Experience
            </h2>
            <div className="space-y-4">
              {workExperience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-sm font-medium">{exp.position}</h3>
                    <p className="text-xs text-gray-400">
                      {formatDate(exp.startDate)} – {exp.current ? 'Present' : formatDate(exp.endDate)}
                    </p>
                  </div>
                  <p className="text-xs text-gray-500">{exp.company}</p>
                  {exp.description && (
                    <p className="text-xs text-gray-600 mt-1">{exp.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {education.length > 0 && (
          <section>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">
              Education
            </h2>
            <div className="space-y-2">
              {education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-sm font-medium">{edu.institution}</h3>
                    <p className="text-xs text-gray-400">
                      {formatDate(edu.startDate)} – {formatDate(edu.endDate)}
                    </p>
                  </div>
                  <p className="text-xs text-gray-500">
                    {edu.degree} in {edu.field}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {skills.length > 0 && (
          <section>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">
              Skills
            </h2>
            <div className="flex flex-wrap gap-1">
              {skills.map((skill) => (
                <span
                  key={skill.id}
                  className="text-xs text-gray-600 border border-gray-200 px-2 py-0.5"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </section>
        )}

        {projects.length > 0 && (
          <section>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">
              Projects
            </h2>
            <div className="space-y-3">
              {projects.map((project) => (
                <div key={project.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-sm font-medium">{project.name}</h3>
                    <p className="text-xs text-gray-400">
                      {formatDate(project.startDate)} – {formatDate(project.endDate)}
                    </p>
                  </div>
                  {project.description && (
                    <p className="text-xs text-gray-600 mt-1">{project.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
