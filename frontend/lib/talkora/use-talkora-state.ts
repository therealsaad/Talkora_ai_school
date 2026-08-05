'use client'

import { useCallback, useEffect, useState } from 'react'
import { mockServices, mockStudent } from './mock-services'
import type { Avatar, Conversation, Student } from './types'

export function useTalkoraState() {
  const [student, setStudent] = useState<Student | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)
  const [completedQuests, setCompletedQuests] = useState<number[]>([0, 2])
  const [conversation, setConversation] = useState<Conversation>(mockStudent.conversation)

  useEffect(() => {
    let mounted = true
    mockServices.student.getStudent(mockStudent.id).then((result) => {
      if (!mounted) return
      if (result.error) setError(result.error)
      else setStudent(result.data)
      setLoading(false)
    })
    return () => { mounted = false }
  }, [])

  const updateAvatar = useCallback(async (avatar: Avatar) => {
    if (!student) return
    const result = await mockServices.avatar.updateAvatar(student.id, avatar)
    if (result.data) setStudent((current) => current ? { ...current, avatar: result.data } : current)
  }, [student])

  const completeQuest = useCallback((index: number, xp: number) => {
    setCompletedQuests((current) => current.includes(index) ? current : [...current, index])
    setStudent((current) => current ? { ...current, progress: { ...current.progress, xp: current.progress.xp + xp } } : current)
  }, [])

  const toggleConversation = useCallback(async () => {
    if (conversation.status === 'recording') setConversation((current) => ({ ...current, status: 'complete', response: 'My dream room has a reading corner and a window to the stars.' }))
    else {
      const result = await mockServices.voice.startConversation(conversation.id)
      if (result.data) setConversation(result.data)
    }
  }, [conversation.id, conversation.status])

  return { student, loading, error, completedQuests, updateAvatar, completeQuest, conversation, toggleConversation }
}
