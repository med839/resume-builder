'use client'

import { Resume } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { FileText, Plus, Trash2, Copy, Eye } from 'lucide-react'
import { formatDate } from '@/lib/utils'
import { templateNames } from '@/components/templates'

interface DashboardProps {
  resumes: Resume[]
  activeId: string
  onSelect: (id: string) => void
  onNew: () => void
  onDuplicate: (id: string) => void
  onDelete: (id: string) => void
}

export function Dashboard({ resumes, activeId, onSelect, onNew, onDuplicate, onDelete }: DashboardProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">My Resumes</h1>
        <Button onClick={onNew}>
          <Plus className="h-4 w-4 mr-2" /> New Resume
        </Button>
      </div>

      {resumes.length === 0 ? (
        <div className="text-center py-16">
          <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <h2 className="text-lg font-medium mb-2">No resumes yet</h2>
          <p className="text-sm text-muted-foreground mb-6">
            Create your first resume to get started.
          </p>
          <Button onClick={onNew}>
            <Plus className="h-4 w-4 mr-2" /> Create Resume
          </Button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {resumes.map((resume) => (
            <Card
              key={resume.id}
              className={`cursor-pointer transition-all hover:shadow-md ${
                resume.id === activeId ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => onSelect(resume.id)}
            >
              <CardHeader className="pb-3">
                <CardTitle className="text-base truncate">{resume.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p>Template: {templateNames[resume.template]}</p>
                  <p>Updated: {formatDate(new Date(resume.updatedAt).toISOString())}</p>
                  <p>Created: {formatDate(new Date(resume.createdAt).toISOString())}</p>
                </div>
                <div className="flex gap-2 mt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={(e) => {
                      e.stopPropagation()
                      onSelect(resume.id)
                    }}
                  >
                    <Eye className="h-4 w-4 mr-1" /> Open
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={(e) => {
                      e.stopPropagation()
                      onDuplicate(resume.id)
                    }}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="text-destructive"
                    onClick={(e) => {
                      e.stopPropagation()
                      onDelete(resume.id)
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
