'use client'

import { TemplateId } from '@/types'
import { templateNames, templateDescriptions } from '@/components/templates'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface TemplateSelectorProps {
  selected: TemplateId
  onSelect: (template: TemplateId) => void
}

const templates: TemplateId[] = ['modern', 'minimal', 'professional', 'corporate', 'ats']

export function TemplateSelector({ selected, onSelect }: TemplateSelectorProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Template</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {templates.map((id) => (
          <Button
            key={id}
            variant="outline"
            className={cn(
              'w-full justify-start h-auto py-3 px-4',
              selected === id && 'border-primary bg-primary/5'
            )}
            onClick={() => onSelect(id)}
          >
            <div className="text-left">
              <div className="font-medium text-sm">{templateNames[id]}</div>
              <div className="text-xs text-muted-foreground mt-0.5">
                {templateDescriptions[id]}
              </div>
            </div>
          </Button>
        ))}
      </CardContent>
    </Card>
  )
}
