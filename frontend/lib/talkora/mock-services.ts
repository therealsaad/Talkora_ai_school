import type { Achievement, Avatar, Conversation, Lesson, Progress, RepositoryResult, Student } from './types'

const defaultAvatar: Avatar = {
  model: undefined,
  skin: '#f4b995',
  hair: 'comet',
  eyes: 'bright',
  outfit: '#7868df',
  accessories: 'star',
  expression: 'joy',
  animation: 'idle',
}

const lessons: Lesson[] = [
  { id: 'words', title: 'The Power of Words', subtitle: 'Vocabulary voyage', durationMinutes: 12, xp: 80, color: 'peach', kind: 'vocabulary', status: 'continue' },
  { id: 'pro', title: 'Talk like a Pro', subtitle: 'Speaking studio', durationMinutes: 8, xp: 60, color: 'mint', kind: 'speaking', status: 'start' },
  { id: 'moonbase', title: 'Story Quest: Moonbase', subtitle: 'Reading mission', durationMinutes: 15, xp: 100, color: 'lilac', kind: 'reading', status: 'start' },
  { id: 'grammar', title: 'Grammar garden', subtitle: 'Grammar lab', durationMinutes: 10, xp: 70, color: 'sky', kind: 'grammar', status: 'start' },
]

const achievements: Achievement[] = ['First flight', 'Voice spark', 'Week warrior', 'Book worm', 'Word collector', 'Story maker', 'Early bird', 'Future star'].map((name, index) => ({
  id: name.toLowerCase().replaceAll(' ', '-'), name, description: index > 5 ? 'Keep exploring to unlock' : `Earned ${index + 1} week${index ? 's' : ''} ago`, earned: index <= 5,
}))

const initialProgress: Progress = { xp: 1240, level: 8, levelTitle: 'Word wizard', streakDays: 7, weeklyGoalPercent: 86, speakingConfidence: 72, skills: { Vocabulary: 78, Speaking: 72, Reading: 91, Grammar: 64 }, completedLessons: 42, wordsDiscovered: 318 }

export const mockStudent: Student = {
  id: 'student-aarav', name: 'Aarav', grade: 6, avatar: defaultAvatar, progress: initialProgress, lessons, achievements,
  aiProfile: { name: 'Nova', tone: 'encouraging', specialty: 'stories and self-expression', note: 'You are doing great! Remember, a detail makes every story more interesting.' },
  conversation: { id: 'room-dream', prompt: 'My dream room has…', status: 'ready' },
}

export interface AuthService { getSession(): Promise<RepositoryResult<{ studentId: string }>> }
export interface StudentService { getStudent(id: string): Promise<RepositoryResult<Student>> }
export interface AvatarService { updateAvatar(id: string, avatar: Avatar): Promise<RepositoryResult<Avatar>> }
export interface LessonService { listLessons(studentId: string): Promise<RepositoryResult<Lesson[]>> }
export interface ProgressService { getProgress(studentId: string): Promise<RepositoryResult<Progress>> }
export interface AIService { getProfile(studentId: string): Promise<RepositoryResult<Student['aiProfile']>> }
export interface VoiceService { startConversation(id: string): Promise<RepositoryResult<Conversation>> }

export const mockServices: {
  auth: AuthService; student: StudentService; avatar: AvatarService; lessons: LessonService; progress: ProgressService; ai: AIService; voice: VoiceService
} = {
  auth: { async getSession() { return { data: { studentId: mockStudent.id }, error: null } } },
  student: { async getStudent() { return { data: structuredClone(mockStudent), error: null } } },
  avatar: { async updateAvatar(_, avatar) { return { data: avatar, error: null } } },
  lessons: { async listLessons() { return { data: lessons, error: null } } },
  progress: { async getProgress() { return { data: initialProgress, error: null } } },
  ai: { async getProfile() { return { data: mockStudent.aiProfile, error: null } } },
  voice: { async startConversation(id) { return { data: { ...mockStudent.conversation, id, status: 'recording' }, error: null } } },
}
