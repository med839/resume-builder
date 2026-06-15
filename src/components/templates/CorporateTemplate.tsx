'use client'

import { Resume } from '@/types'
import { formatDate } from '@/lib/utils'
import { Separator } from '@/components/ui/separator'

interface TemplateProps {
  resume: Resume
}

export function CorporateTemplate({ resume }: TemplateProps) {
  const { personalInfo, summary, workExperience, education, skills, projects } = resume

  return (
    <div className="bg-white text-gray-900 font-sans">
      <div className="bg-gray-900 text-white px-8 py-6">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{personalInfo.fullName || 'Your Name'}</h1>
            <p className="text-base text-gray-300 mt-1">{personalInfo.jobTitle || 'Job Title'}</p>
          </div>
          <div className="text-right text-xs text-gray-300 space-y-0.5">
            {personalInfo.email && <p>{personalInfo.email}</p>}
            {personalInfo.phone && <p>{personalInfo.phone}</p>}
            {personalInfo.location && <p>{personalInfo.location}</p>}
          </div>
        </div>
      </div>

      <div className="px-8 py-6 space-y-5">
        {summary && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
              Executive Summary
            </h2>
            <Separator className="mb-2" />
            <p className="text-sm leading-relaxed text-gray-700">{summary}</p>
          </section>
        )}

        {workExperience.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
              Experience
            </h2>
            <Separator className="mb-2" />
            <div className="space-y-4">
              {workExperience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-semibold text-gray-800">{exp.position}</h3>
                    <p className="text-xs text-gray-500">
                      {formatDate(exp.startDate)} – {exp.current ? 'Present' : formatDate(exp.endDate)}
                    </p>
                  </div>
                  <p className="text-sm text-gray-600">{exp.company}</p>
                  {exp.description && (
                    <p className="text-sm text-gray-600 mt-1">{exp.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {education.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
              Education
            </h2>
            <Separator className="mb-2" />
            <div className="space-y-2">
              {education.map((edu) => (
                <div key={edu.id} className="flex justify-between items-baseline">
                  <div>
                    <h3 className="font-semibold text-gray-800">{edu.institution}</h3>
                    <p className="text-sm text-gray-600">
                      {edu.degree} in {edu.field}
                    </p>
                  </div>
                  <div className="text-right text-xs text-gray-500">
                    <p>
                      {formatDate(edu.startDate)} – {formatDate(edu.endDate)}
                    </p>
                    {edu.gpa && <p>GPA: {edu.gpa}</p>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {skills.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
              Core Competencies
            </h2>
            <Separator className="mb-2" />
            <div className="grid grid-cols-3 gap-2">
              {skills.map((skill) => (
                <div key={skill.id} className="text-sm text-gray-700">
                  {skill.name}
                  <div className="w-full bg-gray-200 h-1 mt-1 rounded">
                    <div
                      className="bg-gray-800 h-1 rounded"
                      style={{
                        width:
                          skill.level === 'expert'
                            ? '100%'
                            : skill.level === 'advanced'
                              ? '75%'
                              : skill.level === 'intermediate'
                                ? '50%'
                                : '25%',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {projects.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
              Key Projects
            </h2>
            <Separator className="mb-2" />
            <div className="space-y-3">
              {projects.map((project) => (
                <div key={project.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-semibold text-gray-800">{project.name}</h3>
                    <p className="text-xs text-gray-500">
                      {formatDate(project.startDate)} – {formatDate(project.endDate)}
                    </p>
                  </div>
                  {project.description && (
                    <p className="text-sm text-gray-600 mt-1">{project.description}</p>
                  )}
                  {project.technologies.length > 0 && (
                    <p className="text-xs text-gray-400 mt-1">{project.technologies.join(' | ')}</p>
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
