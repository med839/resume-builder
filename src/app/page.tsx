'use client'

import { useState, useEffect } from 'react'
import { useResume } from '@/hooks/useResume'
import { Dashboard } from '@/components/layout/Dashboard'
import { TemplateSelector } from '@/components/layout/TemplateSelector'
import { ResumePreview } from '@/components/preview/ResumePreview'
import { PersonalInfoForm } from '@/components/editor/PersonalInfoForm'
import { SummaryEditor } from '@/components/editor/SummaryEditor'
import { WorkExperienceEditor } from '@/components/editor/WorkExperienceEditor'
import { EducationEditor } from '@/components/editor/EducationEditor'
import { SkillsEditor } from '@/components/editor/SkillsEditor'
import { ProjectsEditor } from '@/components/editor/ProjectsEditor'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ArrowLeft, Download, Sparkles } from 'lucide-react'
import { exportPDF } from '@/services/pdf'

type EditorTab = 'personal' | 'summary' | 'experience' | 'education' | 'skills' | 'projects'

export default function Home() {
  const {
    resume,
    resumes,
    updatePersonalInfo,
    setSummary,
    setTemplate,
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
    deleteResume,
    duplicateResume,
    refreshList,
  } = useResume()

  const [view, setView] = useState<'dashboard' | 'editor'>('dashboard')
  const [activeTab, setActiveTab] = useState<EditorTab>('personal')
  const [exporting, setExporting] = useState(false)

  useEffect(() => {
    if (resumes.length > 0 && view === 'dashboard') {
    }
  }, [resumes, view])

  const handleNewResume = () => {
    createNewResume()
    setView('editor')
  }

  const handleSelectResume = (id: string) => {
    loadResume(id)
    setView('editor')
  }

  const handleExportPDF = async () => {
    setExporting(true)
    try {
      await exportPDF('resume-preview', `${resume.personalInfo.fullName || 'resume'}.pdf`)
    } catch (err) {
      console.error('PDF export failed:', err)
    } finally {
      setExporting(false)
    }
  }

  if (view === 'dashboard') {
    return (
      <main className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-6xl mx-auto">
          <Dashboard
            resumes={resumes}
            activeId={resume.id}
            onSelect={handleSelectResume}
            onNew={handleNewResume}
            onDuplicate={duplicateResume}
            onDelete={deleteResume}
          />
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white border-b px-6 py-3 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => setView('dashboard')}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="font-semibold text-lg">{resume.title || 'Untitled Resume'}</h1>
            <p className="text-xs text-muted-foreground">
              {resume.personalInfo.fullName || 'Add your name'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleExportPDF} disabled={exporting}>
            <Download className="h-4 w-4 mr-1" />
            {exporting ? 'Exporting...' : 'Export PDF'}
          </Button>
          <Button variant="default" size="sm" onClick={() => refreshList()}>
            <Sparkles className="h-4 w-4 mr-1" />
            Save
          </Button>
        </div>
      </header>

      <div className="flex h-[calc(100vh-57px)]">
        <aside className="w-80 border-r bg-white overflow-y-auto p-4 space-y-4 shrink-0">
          <TemplateSelector selected={resume.template} onSelect={setTemplate} />

          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as EditorTab)}>
            <TabsList className="grid grid-cols-2 w-full">
              <TabsTrigger value="personal">Info</TabsTrigger>
              <TabsTrigger value="summary">Summary</TabsTrigger>
              <TabsTrigger value="experience">Work</TabsTrigger>
              <TabsTrigger value="education">Education</TabsTrigger>
              <TabsTrigger value="skills">Skills</TabsTrigger>
              <TabsTrigger value="projects">Projects</TabsTrigger>
            </TabsList>

            <div className="mt-4">
              <TabsContent value="personal">
                <PersonalInfoForm data={resume.personalInfo} onChange={updatePersonalInfo} />
              </TabsContent>

              <TabsContent value="summary">
                <SummaryEditor
                  summary={resume.summary}
                  jobTitle={resume.personalInfo.jobTitle}
                  skills={resume.skills.map((s) => s.name)}
                  onChange={setSummary}
                />
              </TabsContent>

              <TabsContent value="experience">
                <WorkExperienceEditor
                  items={resume.workExperience}
                  onAdd={addWorkExperience}
                  onUpdate={updateWorkExperience}
                  onRemove={removeWorkExperience}
                />
              </TabsContent>

              <TabsContent value="education">
                <EducationEditor
                  items={resume.education}
                  onAdd={addEducation}
                  onUpdate={updateEducation}
                  onRemove={removeEducation}
                />
              </TabsContent>

              <TabsContent value="skills">
                <SkillsEditor
                  items={resume.skills}
                  jobTitle={resume.personalInfo.jobTitle}
                  onAddSkill={(name, level) => addSkill(name, level)}
                  onUpdate={updateSkill}
                  onRemove={removeSkill}
                />
              </TabsContent>

              <TabsContent value="projects">
                <ProjectsEditor
                  items={resume.projects}
                  onAdd={addProject}
                  onUpdate={updateProject}
                  onRemove={removeProject}
                />
              </TabsContent>
            </div>
          </Tabs>
        </aside>

        <section className="flex-1 overflow-y-auto p-8 bg-gray-100 flex justify-center">
          <div className="sticky top-0">
            <ResumePreview resume={resume} />
          </div>
        </section>
      </div>
    </main>
  )
}
