'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Plus, Trash2, Sparkles, RefreshCw } from 'lucide-react'
import { Project } from '@/types'
import { generateProjectDescription } from '@/services/ai'

interface ProjectsEditorProps {
  items: Project[]
  onAdd: () => void
  onUpdate: (id: string, updates: Partial<Project>) => void
  onRemove: (id: string) => void
}

function ProjectItem({
  item,
  onUpdate,
  onRemove,
}: {
  item: Project
  onUpdate: (updates: Partial<Project>) => void
  onRemove: () => void
}) {
  const [generating, setGenerating] = useState(false)

  const handleGenerate = async () => {
    if (!item.name) return
    setGenerating(true)
    try {
      const result = await generateProjectDescription(item.name, item.technologies)
      onUpdate({ description: result })
    } catch (err) {
      console.error('Failed to generate description:', err)
    } finally {
      setGenerating(false)
    }
  }

  return (
    <div className="space-y-3 p-4 border rounded-lg relative">
      <Button
        variant="ghost"
        size="icon"
        className="absolute top-2 right-2 text-destructive"
        onClick={onRemove}
      >
        <Trash2 className="h-4 w-4" />
      </Button>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <Label>Project Name</Label>
          <Input
            placeholder="Project name"
            value={item.name}
            onChange={(e) => onUpdate({ name: e.target.value })}
          />
        </div>
        <div className="space-y-1">
          <Label>URL</Label>
          <Input
            placeholder="https://..."
            value={item.url}
            onChange={(e) => onUpdate({ url: e.target.value })}
          />
        </div>
        <div className="space-y-1">
          <Label>Start Date</Label>
          <Input
            type="month"
            value={item.startDate}
            onChange={(e) => onUpdate({ startDate: e.target.value })}
          />
        </div>
        <div className="space-y-1">
          <Label>End Date</Label>
          <Input
            type="month"
            value={item.endDate}
            onChange={(e) => onUpdate({ endDate: e.target.value })}
          />
        </div>
      </div>

      <div className="space-y-1">
        <Label>Technologies (comma-separated)</Label>
        <Input
          placeholder="React, Node.js, TypeScript"
          value={item.technologies.join(', ')}
          onChange={(e) =>
            onUpdate({
              technologies: e.target.value.split(',').map((t) => t.trim()).filter(Boolean),
            })
          }
        />
      </div>

      <div className="space-y-1">
        <Label>Description</Label>
        <Textarea
          placeholder="Describe your project..."
          value={item.description}
          onChange={(e) => onUpdate({ description: e.target.value })}
          rows={3}
        />
      </div>

      <Button
        variant="outline"
        size="sm"
        onClick={handleGenerate}
        disabled={generating || !item.name}
      >
        {generating ? (
          <RefreshCw className="h-4 w-4 mr-1 animate-spin" />
        ) : (
          <Sparkles className="h-4 w-4 mr-1" />
        )}
        Generate with AI
      </Button>
    </div>
  )
}

export function ProjectsEditor({ items, onAdd, onUpdate, onRemove }: ProjectsEditorProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg">Projects</CardTitle>
        <Button variant="outline" size="sm" onClick={onAdd}>
          <Plus className="h-4 w-4 mr-1" /> Add
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {items.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-8">
            No projects added yet. Click &ldquo;Add&rdquo; to get started.
          </p>
        )}
        {items.map((item) => (
          <ProjectItem
            key={item.id}
            item={item}
            onUpdate={(updates) => onUpdate(item.id, updates)}
            onRemove={() => onRemove(item.id)}
          />
        ))}
      </CardContent>
    </Card>
  )
}
