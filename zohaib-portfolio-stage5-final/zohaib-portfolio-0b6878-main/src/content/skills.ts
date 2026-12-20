export type SkillIcon =
  | 'python'
  | 'workflow'
  | 'ai'
  | 'automation'
  | 'voice'
  | 'git'
  | 'web'
  | 'cloud'

export type SkillGroup = 'Programming & AI' | 'Automation' | 'Tools & platforms'

export const skillGroups: SkillGroup[] = [
  'Programming & AI',
  'Automation',
  'Tools & platforms',
]

export type Skill = {
  name: string
  note: string
  icon: SkillIcon
  group: SkillGroup
}

/** Technologies used in projects or studied. No proficiency levels by design. */
export const skills: Skill[] = [
  {
    name: 'Python',
    note: 'Scripting and the voice assistant project',
    icon: 'python',
    group: 'Programming & AI',
  },
  {
    name: 'n8n',
    note: 'Lead capture and follow-up workflows',
    icon: 'workflow',
    group: 'Automation',
  },
  {
    name: 'Artificial Intelligence',
    note: 'Integrating AI models into projects',
    icon: 'ai',
    group: 'Programming & AI',
  },
  {
    name: 'Workflow Automation',
    note: 'Connecting forms, sheets, and email',
    icon: 'automation',
    group: 'Automation',
  },
  {
    name: 'ElevenLabs',
    note: 'Text-to-speech for voice output',
    icon: 'voice',
    group: 'Programming & AI',
  },
  {
    name: 'Git & GitHub',
    note: 'Version control for projects',
    icon: 'git',
    group: 'Tools & platforms',
  },
  {
    name: 'Web Technologies',
    note: 'Web fundamentals and integrations',
    icon: 'web',
    group: 'Tools & platforms',
  },
  {
    name: 'Cloud Computing',
    note: 'An area of ongoing study',
    icon: 'cloud',
    group: 'Tools & platforms',
  },
]
