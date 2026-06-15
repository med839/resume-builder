import { AIRequest, AIResponse } from '@/types'

const FUNCTIONS_BASE = '/.netlify/functions'

export async function callAI(request: AIRequest): Promise<AIResponse> {
  const response = await fetch(`${FUNCTIONS_BASE}/ai`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  })

  if (!response.ok) {
    const error = await response.text()
    throw new Error(error || 'AI request failed')
  }

  return response.json()
}

export async function generateSummary(jobTitle: string, skills: string[]): Promise<string> {
  const result = await callAI({
    action: 'generate-summary',
    content: jobTitle,
    context: skills.join(', '),
  })
  return result.result
}

export async function improveSummary(summary: string): Promise<string> {
  const result = await callAI({
    action: 'improve-summary',
    content: summary,
  })
  return result.result
}

export async function rewriteExperience(description: string): Promise<string> {
  const result = await callAI({
    action: 'rewrite-experience',
    content: description,
  })
  return result.result
}

export async function suggestSkills(jobTitle: string, existingSkills: string[]): Promise<string> {
  const result = await callAI({
    action: 'suggest-skills',
    content: jobTitle,
    context: existingSkills.join(', '),
  })
  return result.result
}

export async function generateProjectDescription(projectName: string, technologies: string[]): Promise<string> {
  const result = await callAI({
    action: 'generate-project-description',
    content: projectName,
    context: technologies.join(', '),
  })
  return result.result
}
