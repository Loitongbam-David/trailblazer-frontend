const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export async function fetchRoadmap(userId) {
  const res = await fetch(`${API_URL}/api/roadmap/${userId}`)
  if (!res.ok) throw new Error('Failed to fetch roadmap')
  return res.json()
}

export async function fetchSchedule(userId) {
  const res = await fetch(`${API_URL}/api/scheduler/${userId}`)
  if (!res.ok) throw new Error('Failed to fetch schedule')
  return res.json()
}

export async function synthesizeContent(topicId, rawContext = '') {
  const res = await fetch(`${API_URL}/api/ai/synthesize`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ topic_id: topicId, raw_context: rawContext })
  })
  if (!res.ok) throw new Error('Failed to synthesize content')
  return res.json()
}

export async function sendTutorMessage(userId, topicId, message, history) {
  const res = await fetch(`${API_URL}/api/ai/tutor`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      user_id: userId,
      topic_id: topicId,
      message,
      conversation_history: history
    })
  })
  if (!res.ok) throw new Error('Failed to send message')
  return res.json()
}

export async function fetchChatHistory(userId, topicId) {
  const res = await fetch(`${API_URL}/api/ai/history/${userId}/${topicId}`)
  if (!res.ok) throw new Error('Failed to fetch history')
  return res.json()
}

export async function markTopicComplete(userId, topicId, masteryScore = 100) {
  const res = await fetch(`${API_URL}/api/progress/update`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      user_id: userId,
      topic_id: topicId,
      status: 'completed',
      mastery_score: masteryScore,
    })
  })
  if (!res.ok) throw new Error('Failed to update progress')
  return res.json()
}

export async function markTopicInProgress(userId, topicId) {
  const res = await fetch(`${API_URL}/api/progress/update`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      user_id: userId,
      topic_id: topicId,
      status: 'in_progress',
      mastery_score: 50,
    })
  })
  if (!res.ok) throw new Error('Failed to update progress')
  return res.json()
}