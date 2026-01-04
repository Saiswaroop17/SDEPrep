import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Check, Circle, ExternalLink, PlayCircle } from 'lucide-react'
import type { Topic } from '../data/syllabus'
import { ResourceModal } from './ResourceModal'

interface TopicCardProps {
    topic: Topic
    completed: Set<string>
    onToggle: (id: string) => void
    levelColor: string
    delay: number
}

export default function TopicCard({ topic, completed, onToggle, levelColor, delay }: TopicCardProps) {
    const [isExpanded, setIsExpanded] = useState(false)
    const [selectedItem, setSelectedItem] = useState<string | null>(null)

    const completedCount = topic.items.filter((_, i) => completed.has(`${topic.id}-${i}`)).length
    const allCompleted = completedCount === topic.items.length
    const someCompleted = completedCount > 0 && !allCompleted

    return (
        <motion.div
            className={`topic-card ${allCompleted ? 'completed' : ''} ${someCompleted ? 'partial' : ''}`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay }}
            style={{ '--level-color': levelColor } as React.CSSProperties}
        >
            <button
                className="topic-header"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <div className="topic-header-left">
                    <div className={`topic-status ${allCompleted ? 'done' : someCompleted ? 'partial' : ''}`}>
                        {allCompleted ? (
                            <Check className="status-icon done" />
                        ) : (
                            <Circle className="status-icon" />
                        )}
                    </div>
                    <div className="topic-info">
                        <h4 className="topic-name">{topic.name}</h4>
                        <span className="topic-count">{completedCount}/{topic.items.length} items</span>
                    </div>
                </div>
                <motion.div
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="expand-icon"
                >
                    <ChevronDown />
                </motion.div>
            </button>

            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        className="topic-items"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                    >
                        <ul className="items-list">
                            {topic.items.map((item, index) => {
                                const itemId = `${topic.id}-${index}`
                                const isCompleted = completed.has(itemId)

                                return (
                                    <motion.li
                                        key={itemId}
                                        className={`item ${isCompleted ? 'completed' : ''}`}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.03 }}
                                    >
                                        <label className="item-label">
                                            <input
                                                type="checkbox"
                                                checked={isCompleted}
                                                onChange={() => onToggle(itemId)}
                                                className="item-checkbox"
                                            />
                                            <span className="custom-checkbox" style={{ borderColor: levelColor }}>
                                                {isCompleted && <Check className="check-icon" style={{ color: levelColor }} />}
                                            </span>
                                            <span
                                                className="item-text hover:text-blue-400 transition-colors"
                                                onClick={(e) => {
                                                    e.preventDefault()
                                                    setSelectedItem(item)
                                                }}
                                                title="Click for resources"
                                            >
                                                {item}
                                            </span>
                                        </label>
                                    </motion.li>
                                )
                            })}
                        </ul>

                        {topic.tasks && topic.tasks.length > 0 && (
                            <div className="topic-tasks">
                                <h5 className="tasks-header">Practice Problems</h5>
                                <ul className="tasks-list">
                                    {topic.tasks.map((task) => {
                                        const isCompleted = completed.has(task.id)
                                        return (
                                            <motion.li
                                                key={task.id}
                                                className={`task-item ${isCompleted ? 'completed' : ''}`}
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                            >
                                                <div className="task-content">
                                                    <button
                                                        onClick={() => onToggle(task.id)}
                                                        className={`task-checkbox-btn ${isCompleted ? 'checked' : ''}`}
                                                    >
                                                        {isCompleted && <Check size={12} />}
                                                    </button>
                                                    <div className="task-details">
                                                        <div className="task-title-row">
                                                            <span className="task-name">{task.name}</span>
                                                            <span className={`task-difficulty ${task.difficulty.toLowerCase()}`}>
                                                                {task.difficulty}
                                                            </span>
                                                        </div>
                                                        <div className="task-resources">
                                                            {task.resources.leetcode && (
                                                                <a
                                                                    href={task.resources.leetcode}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="resource-link leetcode"
                                                                >
                                                                    <ExternalLink size={12} />
                                                                    LeetCode
                                                                </a>
                                                            )}
                                                            {task.resources.neetcode && (
                                                                <a
                                                                    href={task.resources.neetcode}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="resource-link video"
                                                                >
                                                                    <PlayCircle size={12} />
                                                                    Video Solution
                                                                </a>
                                                            )}
                                                            {task.resources.guide && (
                                                                <a
                                                                    href={task.resources.guide}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="resource-link guide"
                                                                >
                                                                    <ExternalLink size={12} />
                                                                    Guide
                                                                </a>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </motion.li>
                                        )
                                    })}
                                </ul>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            {selectedItem && (
                <ResourceModal
                    item={selectedItem}
                    topic={topic}
                    isOpen={!!selectedItem}
                    onClose={() => setSelectedItem(null)}
                />
            )}
        </motion.div>
    )
}
