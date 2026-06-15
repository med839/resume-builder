import { Resume } from '@/types'

const STORAGE_KEY = 'resume-builder-resumes'
const ACTIVE_KEY = 'resume-builder-active'

export function saveResume(resume: Resume): void {
  const resumes = getAllResumes()
  const index = resumes.findIndex((r) => r.id === resume.id)
  resume.updatedAt = Date.now()

  if (index >= 0) {
    resumes[index] = resume
  } else {
    resumes.push(resume)
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(resumes))
  setActiveResume(resume.id)
}

export function getAllResumes(): Resume[] {
  if (typeof window === 'undefined') return []
  const data = localStorage.getItem(STORAGE_KEY)
  if (!data) return []
  try {
    return JSON.parse(data) as Resume[]
  } catch {
    return []
  }
}

export function getResume(id: string): Resume | null {
  const resumes = getAllResumes()
  return resumes.find((r) => r.id === id) ?? null
}

export function deleteResume(id: string): void {
  const resumes = getAllResumes().filter((r) => r.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(resumes))

  const active = getActiveResume()
  if (active === id) {
    localStorage.removeItem(ACTIVE_KEY)
  }
}

export function duplicateResume(id: string): Resume | null {
  const original = getResume(id)
  if (!original) return null

  const duplicate: Resume = {
    ...original,
    id: crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    title: `${original.title} (Copy)`,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  }

  saveResume(duplicate)
  return duplicate
}

export function setActiveResume(id: string): void {
  localStorage.setItem(ACTIVE_KEY, id)
}

export function getActiveResume(): string | null {
  if (typeof window === 'undefined') return null
  return localStorage.getItem(ACTIVE_KEY)
}
