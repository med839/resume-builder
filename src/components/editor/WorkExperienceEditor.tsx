'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Plus, Trash2, Sparkles, RefreshCw } from 'lucide-react'
import { WorkExperience } from '@/types'
import { rewriteExperience } from '@/services/ai'

interface WorkExperienceEditorProps {
  items: WorkExperience[]
  onAdd: () => void
  onUpdate: (id: string, updates: Partial<WorkExperience>) => void
  onRemove: (id: string) => void
}

function ExperienceItem({
  item,
  onUpdate,
  onRemove,
}: {
  item: WorkExperience
  onUpdate: (updates: Partial<WorkExperience>) => void
  onRemove: () => void
}) {
  const [rewriting, setRewriting] = useState(false)

  const handleRewrite = async () => {
    if (!item.description) return
    setRewriting(true)
    try {
      const result = await rewriteExperience(item.description)
      onUpdate({ description: result })
    } catch (err) {
      console.error('Failed to rewrite experience:', err)
    } finally {
      setRewriting(false)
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
          <Label>Company</Label>
          <Input
            placeholder="Company name"
            value={item.company}
            onChange={(e) => onUpdate({ company: e.target.value })}
          />
        </div>
        <div className="space-y-1">
          <Label>Position</Label>
          <Input
            placeholder="Job title"
            value={item.position}
            onChange={(e) => onUpdate({ position: e.target.value })}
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
            disabled={item.current}
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Checkbox
          id={`current-${item.id}`}
          checked={item.current}
          onCheckedChange={(checked) => onUpdate({ current: checked as boolean })}
        />
        <Label htmlFor={`current-${item.id}`}>I currently work here</Label>
      </div>

      <div className="space-y-1">
        <Label>Description</Label>
        <Textarea
          placeholder="Describe your responsibilities and achievements..."
          value={item.description}
          onChange={(e) => onUpdate({ description: e.target.value })}
          rows={3}
        />
      </div>

      <Button
        variant="outline"
        size="sm"
        onClick={handleRewrite}
        disabled={rewriting || !item.description}
      >
        {rewriting ? (
          <RefreshCw className="h-4 w-4 mr-1 animate-spin" />
        ) : (
          <Sparkles className="h-4 w-4 mr-1" />
        )}
        Rewrite with AI
      </Button>
    </div>
  )
}

export function WorkExperienceEditor({ items, onAdd, onUpdate, onRemove }: WorkExperienceEditorProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg">Work Experience</CardTitle>
        <Button variant="outline" size="sm" onClick={onAdd}>
          <Plus className="h-4 w-4 mr-1" /> Add
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {items.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-8">
            No work experience added yet. Click &ldquo;Add&rdquo; to get started.
          </p>
        )}
        {items.map((item) => (
          <ExperienceItem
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
