'use client'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { PersonalInfo } from '@/types'

interface PersonalInfoFormProps {
  data: PersonalInfo
  onChange: (info: Partial<PersonalInfo>) => void
}

interface FieldDef {
  key: keyof PersonalInfo
  label: string
  placeholder: string
  type?: string
}

const fields: FieldDef[] = [
  { key: 'fullName', label: 'Full Name', placeholder: 'John Doe' },
  { key: 'jobTitle', label: 'Job Title', placeholder: 'Software Engineer' },
  { key: 'email', label: 'Email', placeholder: 'john@example.com', type: 'email' },
  { key: 'phone', label: 'Phone', placeholder: '+1 (555) 123-4567', type: 'tel' },
  { key: 'location', label: 'Location', placeholder: 'San Francisco, CA' },
  { key: 'linkedin', label: 'LinkedIn', placeholder: 'linkedin.com/in/johndoe' },
  { key: 'website', label: 'Website', placeholder: 'johndoe.com' },
]

export function PersonalInfoForm({ data, onChange }: PersonalInfoFormProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Personal Information</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {fields.map(({ key, label, placeholder, type = 'text' }) => (
          <div key={key} className="space-y-1">
            <Label htmlFor={key}>{label}</Label>
            <Input
              id={key}
              type={type}
              placeholder={placeholder}
              value={data[key]}
              onChange={(e) => onChange({ [key]: e.target.value })}
            />
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
