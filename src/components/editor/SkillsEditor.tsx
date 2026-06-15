'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Plus, X, Sparkles, RefreshCw } from 'lucide-react'
import { Skill } from '@/types'
import { suggestSkills } from '@/services/ai'

interface SkillsEditorProps {
  items: Skill[]
  jobTitle: string
  onAddSkill: (name: string, level: Skill['level']) => void
  onUpdate: (id: string, updates: Partial<Skill>) => void
  onRemove: (id: string) => void
}

const levelLabels: Record<Skill['level'], string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
  expert: 'Expert',
}

export function SkillsEditor({ items, jobTitle, onAddSkill, onUpdate, onRemove }: SkillsEditorProps) {
  const [suggesting, setSuggesting] = useState(false)
  const [newSkillName, setNewSkillName] = useState('')

  const handleAdd = () => {
    if (!newSkillName.trim()) return
    onAddSkill(newSkillName.trim(), 'intermediate')
    setNewSkillName('')
  }

  const handleSuggest = async () => {
    if (!jobTitle) return
    setSuggesting(true)
    try {
      const result = await suggestSkills(
        jobTitle,
        items.map((s) => s.name)
      )
      const suggested = result
        .split(',')
        .map((s) => s.trim())
        .filter((s) => s && !items.find((existing) => existing.name.toLowerCase() === s.toLowerCase()))

      suggested.forEach((name) => onAddSkill(name, 'intermediate'))
    } catch (err) {
      console.error('Failed to suggest skills:', err)
    } finally {
      setSuggesting(false)
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg">Skills</CardTitle>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleSuggest} disabled={suggesting || !jobTitle}>
            {suggesting ? (
              <RefreshCw className="h-4 w-4 mr-1 animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4 mr-1" />
            )}
            Suggest
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {items.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-4">
            No skills added yet.
          </p>
        )}
        <div className="flex flex-wrap gap-2">
          {items.map((skill) => (
            <Badge key={skill.id} variant="secondary" className="pr-1 gap-1 py-1">
              <Select
                value={skill.level}
                onValueChange={(value) => onUpdate(skill.id, { level: value as Skill['level'] })}
              >
                <SelectTrigger className="h-5 border-0 p-0 text-xs bg-transparent shadow-none w-16">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(levelLabels).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input
                className="h-5 w-24 border-0 p-0 text-xs bg-transparent inline-flex"
                value={skill.name}
                onChange={(e) => onUpdate(skill.id, { name: e.target.value })}
                placeholder="Skill"
              />
              <Button
                variant="ghost"
                size="icon"
                className="h-4 w-4 ml-1"
                onClick={() => onRemove(skill.id)}
              >
                <X className="h-3 w-3" />
              </Button>
            </Badge>
          ))}
        </div>
        <div className="flex gap-2">
          <Input
            placeholder="Add a skill..."
            value={newSkillName}
            onChange={(e) => setNewSkillName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
            className="flex-1"
          />
          <Button size="sm" onClick={handleAdd} disabled={!newSkillName.trim()}>
            <Plus className="h-4 w-4 mr-1" /> Add
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
