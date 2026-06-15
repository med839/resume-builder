'use client'

import { useState, useCallback, useEffect } from 'react'
import { Resume, TemplateId, Skill } from '@/types'
import { saveResume, getResume, getAllResumes, deleteResume, duplicateResume, setActiveResume, getActiveResume } from '@/services/storage'
import { getEmptyResume, generateId } from '@/lib/utils'

export function useResume() {
  const [resume, setResume] = useState<Resume>(getEmptyResume)
  const [resumes, setResumes] = useState<Resume[]>([])
  const [isDirty, setIsDirty] = useState(false)

  useEffect(() => {
    setResumes(getAllResumes())
    const activeId = getActiveResume()
    if (activeId) {
      const saved = getResume(activeId)
      if (saved) setResume(saved)
    }
  }, [])

  useEffect(() => {
    if (isDirty) {
      saveResume(resume)
      setIsDirty(false)
    }
  }, [resume, isDirty])

  const updateResume = useCallback((updates: Partial<Resume>) => {
    setResume((prev) => ({ ...prev, ...updates }))
    setIsDirty(true)
  }, [])

  const setTemplate = useCallback((template: TemplateId) => {
    setResume((prev) => ({ ...prev, template }))
    setIsDirty(true)
  }, [])

  const updatePersonalInfo = useCallback((info: Partial<Resume['personalInfo']>) => {
    setResume((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, ...info },
    }))
    setIsDirty(true)
  }, [])

  const setSummary = useCallback((summary: string) => {
    setResume((prev) => ({ ...prev, summary }))
    setIsDirty(true)
  }, [])

  const addWorkExperience = useCallback(() => {
    setResume((prev) => ({
      ...prev,
      workExperience: [
        ...prev.workExperience,
        {
          id: generateId(),
          company: '',
          position: '',
          startDate: '',
          endDate: '',
          current: false,
          description: '',
          bullets: [''],
        },
      ],
    }))
    setIsDirty(true)
  }, [])

  const updateWorkExperience = useCallback((id: string, updates: Partial<Resume['workExperience'][0]>) => {
    setResume((prev) => ({
      ...prev,
      workExperience: prev.workExperience.map((exp) =>
        exp.id === id ? { ...exp, ...updates } : exp
      ),
    }))
    setIsDirty(true)
  }, [])

  const removeWorkExperience = useCallback((id: string) => {
    setResume((prev) => ({
      ...prev,
      workExperience: prev.workExperience.filter((exp) => exp.id !== id),
    }))
    setIsDirty(true)
  }, [])

  const addEducation = useCallback(() => {
    setResume((prev) => ({
      ...prev,
      education: [
        ...prev.education,
        {
          id: generateId(),
          institution: '',
          degree: '',
          field: '',
          startDate: '',
          endDate: '',
          gpa: '',
        },
      ],
    }))
    setIsDirty(true)
  }, [])

  const updateEducation = useCallback((id: string, updates: Partial<Resume['education'][0]>) => {
    setResume((prev) => ({
      ...prev,
      education: prev.education.map((edu) =>
        edu.id === id ? { ...edu, ...updates } : edu
      ),
    }))
    setIsDirty(true)
  }, [])

  const removeEducation = useCallback((id: string) => {
    setResume((prev) => ({
      ...prev,
      education: prev.education.filter((edu) => edu.id !== id),
    }))
    setIsDirty(true)
  }, [])

  const addSkill = useCallback((name?: string, level?: Skill['level']) => {
    setResume((prev) => ({
      ...prev,
      skills: [
        ...prev.skills,
        { id: generateId(), name: name ?? '', level: level ?? 'intermediate' },
      ],
    }))
    setIsDirty(true)
  }, [])

  const updateSkill = useCallback((id: string, updates: Partial<Resume['skills'][0]>) => {
    setResume((prev) => ({
      ...prev,
      skills: prev.skills.map((skill) =>
        skill.id === id ? { ...skill, ...updates } : skill
      ),
    }))
    setIsDirty(true)
  }, [])

  const removeSkill = useCallback((id: string) => {
    setResume((prev) => ({
      ...prev,
      skills: prev.skills.filter((skill) => skill.id !== id),
    }))
    setIsDirty(true)
  }, [])

  const addProject = useCallback(() => {
    setResume((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        {
          id: generateId(),
          name: '',
          description: '',
          url: '',
          technologies: [],
          startDate: '',
          endDate: '',
        },
      ],
    }))
    setIsDirty(true)
  }, [])

  const updateProject = useCallback((id: string, updates: Partial<Resume['projects'][0]>) => {
    setResume((prev) => ({
      ...prev,
      projects: prev.projects.map((proj) =>
        proj.id === id ? { ...proj, ...updates } : proj
      ),
    }))
    setIsDirty(true)
  }, [])

  const removeProject = useCallback((id: string) => {
    setResume((prev) => ({
      ...prev,
      projects: prev.projects.filter((proj) => proj.id !== id),
    }))
    setIsDirty(true)
  }, [])

  const loadResume = useCallback((id: string) => {
    const saved = getResume(id)
    if (saved) {
      setResume(saved)
      setActiveResume(id)
    }
  }, [])

  const createNewResume = useCallback(() => {
    const newResume = { ...getEmptyResume(), id: generateId() }
    setResume(newResume)
    setActiveResume(newResume.id)
    saveResume(newResume)
  }, [])

  const handleDeleteResume = useCallback((id: string) => {
    deleteResume(id)
    setResumes(getAllResumes())
    if (id === resume.id) {
      const remaining = getAllResumes()
      if (remaining.length > 0) {
        loadResume(remaining[0].id)
      } else {
        createNewResume()
      }
    }
  }, [resume.id, loadResume, createNewResume])

  const handleDuplicateResume = useCallback((id: string) => {
    duplicateResume(id)
    setResumes(getAllResumes())
  }, [])

  const refreshList = useCallback(() => {
    setResumes(getAllResumes())
  }, [])

  return {
    resume,
    resumes,
    updateResume,
    setTemplate,
    updatePersonalInfo,
    setSummary,
    addWorkExperience,
    updateWorkExperience,
    removeWorkExperience,
    addEducation,
    updateEducation,
    removeEducation,
    addSkill,
    updateSkill,
    removeSkill,
    addProject,
    updateProject,
    removeProject,
    loadResume,
    createNewResume,
    deleteResume: handleDeleteResume,
    duplicateResume: handleDuplicateResume,
    refreshList,
  }
}
