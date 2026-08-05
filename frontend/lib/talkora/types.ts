export type AvatarAnimation = 'idle' | 'talking' | 'happy' | 'sad'
export type AvatarExpression = 'neutral' | 'joy' | 'surprised' | 'thinking'

export type Avatar = {
  model?: string
  skin: string
  hair: string
  eyes: string
  outfit: string
  accessories: string
  expression: AvatarExpression
  animation: AvatarAnimation
}

export type Lesson = {
  id: string
  title: string
  subtitle: string
  durationMinutes: number
  xp: number
  color: 'peach' | 'mint' | 'lilac' | 'sky'
  kind: 'reading' | 'speaking' | 'vocabulary' | 'grammar'
  status: 'start' | 'continue' | 'complete'
}

export type Progress = {
  xp: number
  level: number
  levelTitle: string
  streakDays: number
  weeklyGoalPercent: number
  speakingConfidence: number
  skills: Record<'Vocabulary' | 'Speaking' | 'Reading' | 'Grammar', number>
  completedLessons: number
  wordsDiscovered: number
}

export type Achievement = {
  id: string
  name: string
  description: string
  earned: boolean
  earnedLabel?: string
}

export type AIProfile = {
  name: string
  tone: 'encouraging' | 'playful' | 'focused'
  specialty: string
  note: string
}

export type Conversation = {
  id: string
  prompt: string
  response?: string
  status: 'ready' | 'recording' | 'complete'
}

export type Student = {
  id: string
  name: string
  grade: 4 | 5 | 6 | 7 | 8
  avatar: Avatar
  progress: Progress
  lessons: Lesson[]
  achievements: Achievement[]
  aiProfile: AIProfile
  conversation: Conversation
}

export type RepositoryResult<T> = { data: T; error: null } | { data: null; error: Error }
