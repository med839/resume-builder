'use client'

import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Plus, Trash2 } from 'lucide-react'
import { Education } from '@/types'

interface EducationEditorProps {
  items: Education[]
  onAdd: () => void
  onUpdate: (id: string, updates: Partial<Education>) => void
  onRemove: (id: string) => void
}

function EducationItem({
  item,
  onUpdate,
  onRemove,
}: {
  item: Education
  onUpdate: (updates: Partial<Education>) => void
  onRemove: () => void
}) {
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
          <Label>Institution</Label>
          <Input
            placeholder="University name"
            value={item.institution}
            onChange={(e) => onUpdate({ institution: e.target.value })}
          />
        </div>
        <div className="space-y-1">
          <Label>Degree</Label>
          <Input
            placeholder="Bachelor's, Master's, etc."
            value={item.degree}
            onChange={(e) => onUpdate({ degree: e.target.value })}
          />
        </div>
        <div className="space-y-1">
          <Label>Field of Study</Label>
          <Input
            placeholder="Computer Science"
            value={item.field}
            onChange={(e) => onUpdate({ field: e.target.value })}
          />
        </div>
        <div className="space-y-1">
          <Label>GPA</Label>
          <Input
            placeholder="3.8"
            value={item.gpa}
            onChange={(e) => onUpdate({ gpa: e.target.value })}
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
    </div>
  )
}

export function EducationEditor({ items, onAdd, onUpdate, onRemove }: EducationEditorProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg">Education</CardTitle>
        <Button variant="outline" size="sm" onClick={onAdd}>
          <Plus className="h-4 w-4 mr-1" /> Add
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {items.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-8">
            No education added yet. Click &ldquo;Add&rdquo; to get started.
          </p>
        )}
        {items.map((item) => (
          <EducationItem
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
