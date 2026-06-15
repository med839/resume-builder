export interface PersonalInfo {
  fullName: string
  jobTitle: string
  email: string
  phone: string
  location: string
  linkedin: string
  website: string
}

export interface WorkExperience {
  id: string
  company: string
  position: string
  startDate: string
  endDate: string
  current: boolean
  description: string
  bullets: string[]
}

export interface Education {
  id: string
  institution: string
  degree: string
  field: string
  startDate: string
  endDate: string
  gpa: string
}

export interface Skill {
  id: string
  name: string
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert'
}

export interface Project {
  id: string
  name: string
  description: string
  url: string
  technologies: string[]
  startDate: string
  endDate: string
}

export interface Resume {
  id: string
  title: string
  template: TemplateId
  personalInfo: PersonalInfo
  summary: string
  workExperience: WorkExperience[]
  education: Education[]
  skills: Skill[]
  projects: Project[]
  createdAt: number
  updatedAt: number
}

export type TemplateId = 'modern' | 'minimal' | 'professional' | 'corporate' | 'ats'

export interface ResumeSection {
  id: string
  label: string
  key: keyof Resume
  enabled: boolean
}

export type AIActionType =
  | 'generate-summary'
  | 'improve-summary'
  | 'rewrite-experience'
  | 'suggest-skills'
  | 'generate-project-description'

export interface AIRequest {
  action: AIActionType
  content: string
  context?: string
}

export interface AIResponse {
  result: string
  error?: string
}

export interface ResumeFormData {
  title: string
  template: TemplateId
  personalInfo: PersonalInfo
  summary: string
}
