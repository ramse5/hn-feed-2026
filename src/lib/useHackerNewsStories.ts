'use client'

import { useState, useEffect } from 'react'

interface Story {
  id: number
  title: string
  url?: string
  domain?: string
  by: string
  score: number
  time: number
  descendants?: number
}

async function fetchStory(id: number): Promise<Story | null> {
  const response = await fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`)
  if (!response.ok) return null
  const data = await response.json()
  if (!data) return null
  
  let domain: string | undefined
  if (data.url) {
    try {
      domain = new URL(data.url).hostname.replace('www.', '')
    } catch {
      // ignore
    }
  }
  
  return {
    id: data.id,
    title: data.title,
    url: data.url,
    domain,
    by: data.by,
    score: data.score,
    time: data.time,
    descendants: data.descendants
  }
}

export function useHackerNewsStories() {
  const [stories, setStories] = useState<Story[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function load() {
      try {
        const response = await fetch('https://hacker-news.firebaseio.com/v0/topstories.json')
        if (!response.ok) throw new Error('Failed to fetch story IDs')
        const newIds = await response.json()
        const top30 = newIds.slice(0, 30)
        
        const stories = await Promise.all(
          top30.map(id => fetchStory(id))
        )
        
        setStories(stories.filter((s): s is Story => s !== null))
      } catch (err: any) {
        setError(err.message || 'Failed to fetch stories')
      } finally {
        setLoading(false)
      }
    }
    
    load()
  }, [])

  return { stories, loading, error }
}

export function getTimeAgo(timestamp: number): string {
  const seconds = Math.floor((Date.now() - timestamp * 1000) / 1000)
  const intervals: Record<string, number> = {
    year: 31536000,
    month: 2592000,
    week: 604800,
    day: 86400,
    hour: 3600,
    minute: 60
  }
  
  for (const [unit, secondsInUnit] of Object.entries(intervals)) {
    const interval = Math.floor(seconds / secondsInUnit)
    if (interval >= 1) {
      return `${interval} ${unit}${interval > 1 ? 's' : ''} ago`
    }
  }
  
  return 'just now'
}
