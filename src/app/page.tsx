'use client'

import { useHackerNewsStories, getTimeAgo } from '@/lib/useHackerNewsStories'
import styles from './page.module.css'

export default function Home() {
  const { stories, loading, error } = useHackerNewsStories()

  if (loading) {
    return (
      <main className={styles.stories}>
        <header className={styles.header}>
          <h1>Hacker News</h1>
        </header>
        {Array.from({ length: 30 }).map((_, i) => (
          <article key={i} className={styles.story}>
            <h2 className={styles.skeletonTitle} />
            <div className={styles.storyMeta}>
              <span className={styles.skeletonMeta} />
              <span className={styles.skeletonMeta} />
              <span className={styles.skeletonMeta} />
              <span className={styles.skeletonMeta} />
            </div>
          </article>
        ))}
      </main>
    )
  }

  if (error) {
    return (
      <main className={styles.stories}>
        <header className={styles.header}>
          <h1>Hacker News</h1>
        </header>
        <div className={styles.error}>{error}</div>
      </main>
    )
  }

  return (
    <main className={styles.stories}>
      <header className={styles.header}>
        <h1>Hacker News</h1>
      </header>
      {stories.map((story, index) => (
        <a
          key={story.id}
          href={story.url || `https://news.ycombinator.com/item?id=${story.id}`}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.story}
        >
          <span className={styles.rank}>{index + 1}.</span>
          <div className={styles.storyContent}>
            <h2 className={styles.storyTitle}>{story.title}</h2>
            <div className={styles.storyMeta}>
              {story.domain && <span className={styles.storyDomain}>{story.domain}</span>}
              <span className={styles.storyAuthor}>by {story.by}</span>
              <span className={styles.storyPoints}>{story.score} points</span>
              <span className={styles.storyTime}>{getTimeAgo(story.time)}</span>
              <span className={styles.storyComments}>{story.descendants || 0} comments</span>
            </div>
          </div>
        </a>
      ))}
      <footer className={styles.footer}>
        <a href="https://news.ycombinator.com">Hacker News</a>
      </footer>
    </main>
  )
}
