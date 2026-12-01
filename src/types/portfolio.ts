export type ProjectCategory = 'all' | 'web' | 'iot'

export interface Project {
  id: string
  title: string
  description: string
  cvBullets?: string[]
  category: Exclude<ProjectCategory, 'all'>
  tags: string[]
  image: string
  repoUrl?: string
  demoUrl?: string
  featured?: boolean
}

export interface SkillGroup {
  category: string
  items: string[]
}

export interface EducationItem {
  institution: string
  degree: string
  period: string
  status: string
  logo?: string
}

export interface LanguageItem {
  language: string
  level: string
}

export interface SocialLink {
  name: string
  url: string
  icon: 'github' | 'linkedin' | 'mail'
}