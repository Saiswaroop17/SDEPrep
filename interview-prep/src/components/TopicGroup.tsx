import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronRight } from 'lucide-react'
import type { TopicGroup as TopicGroupType } from '../data/syllabus'
import TopicCard from './TopicCard'

interface TopicGroupProps {
    group: TopicGroupType
    completed: Set<string>
    onToggle: (id: string) => void
    levelColor: string
    delay: number
}

export default function TopicGroup({ group, completed, onToggle, levelColor, delay }: TopicGroupProps) {
    const [isExpanded, setIsExpanded] = useState(true)

    // Calculate group progress
    const totalItems = group.topics.reduce((acc, t) => acc + t.items.length, 0)
    const completedItems = group.topics.reduce((acc, t) =>
        acc + t.items.filter((_, i) => completed.has(`${t.id}-${i}`)).length, 0
    )
    const progressPercent = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0

    return (
        <motion.section
            className="topic-group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay }}
        >
            <button
                className="topic-group-header"
                onClick={() => setIsExpanded(!isExpanded)}
                style={{ '--level-color': levelColor } as React.CSSProperties}
            >
                <div className="group-header-left">
                    <span className="group-letter" style={{ background: levelColor }}>
                        {group.letter}
                    </span>
                    <h3 className="group-name">{group.name}</h3>
                </div>
                <div className="group-header-right">
                    <div className="group-progress">
                        <span className="progress-count">{completedItems}/{totalItems}</span>
                        <div className="progress-bar">
                            <motion.div
                                className="progress-fill"
                                initial={{ width: 0 }}
                                animate={{ width: `${progressPercent}%` }}
                                style={{ background: levelColor }}
                                transition={{ duration: 0.5, ease: "easeOut" }}
                            />
                        </div>
                    </div>
                    <motion.div
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="chevron-icon"
                    >
                        {isExpanded ? <ChevronDown /> : <ChevronRight />}
                    </motion.div>
                </div>
            </button>

            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        className="topic-group-content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                        <div className="topics-grid">
                            {group.topics.map((topic, index) => (
                                <TopicCard
                                    key={topic.id}
                                    topic={topic}
                                    completed={completed}
                                    onToggle={onToggle}
                                    levelColor={levelColor}
                                    delay={index * 0.05}
                                />
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.section>
    )
}
