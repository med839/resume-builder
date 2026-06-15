import { TemplateId } from '@/types'
import { ModernTemplate } from './ModernTemplate'
import { MinimalTemplate } from './MinimalTemplate'
import { ProfessionalTemplate } from './ProfessionalTemplate'
import { CorporateTemplate } from './CorporateTemplate'
import { ATSTemplate } from './ATSTemplate'

export const templateComponents: Record<TemplateId, React.ComponentType<{ resume: import('@/types').Resume }>> = {
  modern: ModernTemplate,
  minimal: MinimalTemplate,
  professional: ProfessionalTemplate,
  corporate: CorporateTemplate,
  ats: ATSTemplate,
}

export const templateNames: Record<TemplateId, string> = {
  modern: 'Modern',
  minimal: 'Minimal',
  professional: 'Professional',
  corporate: 'Corporate',
  ats: 'ATS Friendly',
}

export const templateDescriptions: Record<TemplateId, string> = {
  modern: 'Clean and colorful design with blue accents',
  minimal: 'Simple and elegant with plenty of white space',
  professional: 'Traditional layout with sophisticated styling',
  corporate: 'Dark header with competency bars for business roles',
  ats: 'Plain, machine-readable format optimized for ATS',
}

export { ModernTemplate, MinimalTemplate, ProfessionalTemplate, CorporateTemplate, ATSTemplate }
