'use client'

import { Resume } from '@/types'
import { templateComponents } from '@/components/templates'

interface ResumePreviewProps {
  resume: Resume
}

export function ResumePreview({ resume }: ResumePreviewProps) {
  const TemplateComponent = templateComponents[resume.template]

  return (
    <div
      id="resume-preview"
      className="w-[210mm] min-h-[297mm] mx-auto shadow-lg bg-white"
      style={{ transform: 'scale(0.8)', transformOrigin: 'top center' }}
    >
      <TemplateComponent resume={resume} />
    </div>
  )
}
