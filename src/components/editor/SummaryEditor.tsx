'use client'

import { useState } from 'react'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Sparkles, RefreshCw } from 'lucide-react'
import { generateSummary, improveSummary } from '@/services/ai'

interface SummaryEditorProps {
  summary: string
  jobTitle: string
  skills: string[]
  onChange: (summary: string) => void
}

export function SummaryEditor({ summary, jobTitle, skills, onChange }: SummaryEditorProps) {
  const [isGenerating, setIsGenerating] = useState(false)
  const [isImproving, setIsImproving] = useState(false)

  const handleGenerate = async () => {
    if (!jobTitle) return
    setIsGenerating(true)
    try {
      const result = await generateSummary(jobTitle, skills)
      onChange(result)
    } catch (err) {
      console.error('Failed to generate summary:', err)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleImprove = async () => {
    if (!summary) return
    setIsImproving(true)
    try {
      const result = await improveSummary(summary)
      onChange(result)
    } catch (err) {
      console.error('Failed to improve summary:', err)
    } finally {
      setIsImproving(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Professional Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Textarea
          placeholder="Write a brief professional summary..."
          value={summary}
          onChange={(e) => onChange(e.target.value)}
          rows={5}
        />
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleGenerate}
            disabled={isGenerating || !jobTitle}
          >
            {isGenerating ? (
              <RefreshCw className="h-4 w-4 mr-1 animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4 mr-1" />
            )}
            Generate
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleImprove}
            disabled={isImproving || !summary}
          >
            {isImproving ? (
              <RefreshCw className="h-4 w-4 mr-1 animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4 mr-1" />
            )}
            Improve
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
